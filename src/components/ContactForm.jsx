// src/components/ContactForm.jsx
import React, { useState, useRef } from 'react';
import { User, Mail, MessageSquare, Tag, CheckCircle, AlertCircle, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const INQUIRY_TYPES = [
  'General Inquiry',
  'Appointment Question',
  'Billing / Insurance',
  'Treatment Information',
  'Emergency',
  'Feedback / Complaint',
  'Other',
];

const ContactForm = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    inquiryType: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID_CONTACT,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setIsSubmitted(true);
    } catch (err) {
      console.error('Contact form submission failed:', err);
      setError('Something went wrong. Please try again or contact us by phone.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      inquiryType: '',
      message: '',
    });
  };

  // ── Success State ──────────────────────────────────────────────
  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft border border-slate-100 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-4">Message Sent!</h3>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Thank you, <strong>{formData.firstName}</strong>! We've received your message and will
          get back to you as soon as possible.
        </p>
        <button onClick={handleReset} className="btn-secondary w-full sm:w-auto">
          Send Another Message
        </button>
      </div>
    );
  }

  // ── Form ───────────────────────────────────────────────────────
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-soft border border-slate-100">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Send us a Message</h3>
        <p className="text-slate-500 text-sm">
          Fill out the form below and we'll get back to you shortly.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm flex items-center gap-3 mb-6">
          <AlertCircle size={18} className="shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <form ref={form} onSubmit={handleSubmit} className="space-y-5">

        {/* Name Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1">
            <label htmlFor="firstName" className="text-sm font-medium text-slate-700 block">
              First Name *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User size={16} />
              </div>
              <input
                type="text"
                id="firstName"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                className="pl-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none"
                placeholder="First Name"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="lastName" className="text-sm font-medium text-slate-700 block">
              Last Name *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User size={16} />
              </div>
              <input
                type="text"
                id="lastName"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                className="pl-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none"
                placeholder="Last Name"
              />
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-slate-700 block">
            Your Email Address *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Mail size={16} />
            </div>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="pl-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none"
              placeholder="example@example.com"
            />
          </div>
        </div>

        {/* Inquiry Type */}
        <div className="space-y-1">
          <label htmlFor="inquiryType" className="text-sm font-medium text-slate-700 block">
            Inquiry Type *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Tag size={16} />
            </div>
            <select
              id="inquiryType"
              name="inquiryType"
              required
              value={formData.inquiryType}
              onChange={handleChange}
              className="pl-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none appearance-none"
            >
              <option value="" disabled>Select inquiry type</option>
              {INQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-1">
          <label htmlFor="subject" className="text-sm font-medium text-slate-700 block">
            Subject *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <MessageSquare size={16} />
            </div>
            <input
              type="text"
              id="subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className="pl-9 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none"
              placeholder="How can we help?"
            />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-1">
          <label htmlFor="message" className="text-sm font-medium text-slate-700 block">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none resize-none"
            placeholder="Write your message here..."
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary py-4 text-lg font-semibold shadow-lg shadow-primary-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            'Sending...'
          ) : (
            <>
              Send Message
              <Send size={18} />
            </>
          )}
        </button>

        <p className="text-xs text-center text-slate-500 mt-2">
          By submitting this form, you agree to our privacy policy. Your information is kept strictly confidential.
        </p>
      </form>
    </div>
  );
};

export default ContactForm;