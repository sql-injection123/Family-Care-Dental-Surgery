// src/components/AppointmentForm.jsx
import React, { useState, useRef } from 'react';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const AppointmentForm = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    let dbSaved = false;
    let emailSent = false;

    // 1️⃣ Attempt to save appointment to MongoDB
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        dbSaved = true;
      } else {
        console.warn("MongoDB appointment save returned non-OK status");
      }
    } catch (dbErr) {
      console.warn("MongoDB appointment save failed, continuing with email fallback:", dbErr);
    }

    // 2️⃣ Attempt email notification via EmailJS
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_APPOINTMENT;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
        emailSent = true;
      }
    } catch (emailErr) {
      console.warn("EmailJS notification error:", emailErr);
    }

    setIsSubmitting(false);

    // 3️⃣ If either storage or email succeeded, confirm booking
    if (dbSaved || emailSent) {
      setIsSubmitted(true);
    } else {
      setError(
        "We were unable to process your request online right now. Please call +260 97771 47 54 or reach out directly on WhatsApp."
      );
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft border border-slate-100 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-4">Request Received!</h3>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Thank you, {formData.name}. Your appointment request for {formData.date} has been submitted securely. Our friendly team will call you shortly to confirm your booking.
        </p>
        <button 
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              name: '', phone: '', email: '', service: '', date: '', time: '', message: ''
            });
          }}
          className="btn-secondary w-full sm:w-auto"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-soft border border-slate-100">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Book Your Visit</h3>
        <p className="text-slate-500 text-sm">Fill out the form below and we'll confirm your appointment.</p>
      </div>

      <form ref={form} onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 p-4 rounded-xl text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className="shrink-0 text-red-500" />
              <p>{error}</p>
            </div>
            <a
              href={`https://wa.me/260977714754?text=${encodeURIComponent(
                `Hello Family Care Dental, I would like to book an appointment for ${formData.name || 'a patient'}${formData.date ? ` on ${formData.date}` : ''}${formData.service ? ` for ${formData.service}` : ''}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-lg text-xs shrink-0 transition-colors"
            >
              Book via WhatsApp
            </a>
          </div>
        )}

        {/* Personal Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label htmlFor="name" className="text-sm font-medium text-slate-700 block">Full Name *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User size={18} />
              </div>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="pl-10 w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 focus:bg-white transition-colors"
                placeholder="Chileshe Mwansa"
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <label htmlFor="phone" className="text-sm font-medium text-slate-700 block">Phone Number *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Phone size={18} />
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="pl-10 w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 focus:bg-white transition-colors"
                placeholder="+260 977 123 456"
              />
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-slate-700 block">Email Address (Optional)</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Mail size={18} />
            </div>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="pl-10 w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 focus:bg-white transition-colors"
              placeholder="chileshe@example.com"
            />
          </div>
        </div>

        {/* Service Needed */}
        <div className="space-y-1">
          <label htmlFor="service" className="text-sm font-medium text-slate-700 block">Service Needed *</label>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 focus:bg-white transition-colors"
          >
            <option value="" disabled>Select a service</option>
            <option value="General Checkup">General Checkup</option>
            <option value="Teeth Cleaning">Teeth Cleaning</option>
            <option value="Whitening">Teeth Whitening</option>
            <option value="Orthodontics">Braces / Orthodontics</option>
            <option value="Dental Implants">Dental Implants</option>
            <option value="Root Canal">Root Canal</option>
            <option value="Other">Other / Not Sure</option>
          </select>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label htmlFor="date" className="text-sm font-medium text-slate-700 block">Preferred Date *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Calendar size={18} />
              </div>
              <input
                type="date"
                id="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="pl-10 w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="time" className="text-sm font-medium text-slate-700 block">Preferred Time *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Clock size={18} />
              </div>
              <select
                id="time"
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="pl-10 w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 focus:bg-white transition-colors"
              >
                <option value="" disabled>Select time</option>
                <option value="Morning">Morning (8:00 - 12:00)</option>
                <option value="Afternoon">Afternoon (13:00 - 17:00)</option>
                <option value="Evening">Evening (17:00 - 19:00)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="space-y-1">
          <label htmlFor="message" className="text-sm font-medium text-slate-700 block">Additional Notes (Optional)</label>
          <div className="relative">
            <div className="absolute top-3 left-3 pointer-events-none text-slate-400">
              <FileText size={18} />
            </div>
            <textarea
              id="message"
              name="message"
              rows="3"
              value={formData.message}
              onChange={handleChange}
              className="pl-10 w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 focus:bg-white transition-colors resize-none"
              placeholder="Any specific concerns? Eg: tooth pain, sensitivity"
            ></textarea>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full btn-primary py-4 text-lg font-semibold shadow-lg shadow-primary-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending Request...' : 'Book Appointment Now'}
        </button>

        <p className="text-xs text-center text-slate-500 mt-4">
          By submitting this form, you agree to our privacy policy. Your information is kept strictly confidential.
        </p>
      </form>
    </div>
  );
};

export default AppointmentForm;