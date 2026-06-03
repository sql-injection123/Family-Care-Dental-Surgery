import React, { useState } from 'react';
import { FaWhatsapp, FaCheckCircle, FaExclamationCircle, FaPaperPlane } from 'react-icons/fa';

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const whatsappNumber = '+260977714754';
      const text = `*New Contact Message from Website*\n\n` +
                   `Name: ${formData.name}\n` +
                   `Email: ${formData.email}\n` +
                   `Subject: ${formData.subject || 'N/A'}\n` +
                   `Message: ${formData.message}`;
      const encodedText = encodeURIComponent(text);
      const whatsappURL = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodedText}`;

      // Open WhatsApp link
      window.open(whatsappURL, '_blank');

      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Failed to open WhatsApp. Please try calling us instead.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-100">
        <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
          <FaCheckCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Message Ready!</h3>
        <p className="text-slate-600 mb-6">
          Your message has been prepared for WhatsApp. Open WhatsApp to send it to us.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="text-green-600 font-medium hover:text-green-700 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-soft border border-slate-100">
      <h3 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h3>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm flex items-center gap-3 mb-6">
          <FaExclamationCircle size={18} />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="name" className="text-sm font-medium text-slate-700">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-green-500 transition-colors"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-green-500 transition-colors"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="subject" className="text-sm font-medium text-slate-700">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-green-500 transition-colors"
            placeholder="How can we help?"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="message" className="text-sm font-medium text-slate-700">Message *</label>
          <textarea
            id="message"
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-green-500 transition-colors resize-none"
            placeholder="Write your message here..."
          ></textarea>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-green-500 hover:bg-green-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
        >
          <span>{isSubmitting ? 'Preparing...' : 'Send via WhatsApp'}</span>
          {!isSubmitting && <FaWhatsapp size={18} />}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;