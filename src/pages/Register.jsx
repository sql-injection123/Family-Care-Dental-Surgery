// src/pages/Register.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User, Mail, Lock, Eye, EyeOff, Phone, Calendar,
  CheckCircle, AlertCircle, HeartPulse, UserPlus, ShieldCheck
} from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.firstName.trim()) errs.firstName = 'First name is required.';
    if (!formData.lastName.trim()) errs.lastName = 'Last name is required.';
    if (!formData.email.trim()) errs.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Enter a valid email address.';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required.';
    if (!formData.dateOfBirth) errs.dateOfBirth = 'Date of birth is required.';
    if (!formData.gender) errs.gender = 'Please select your gender.';
    if (!formData.password) errs.password = 'Password is required.';
    if (!formData.confirmPassword) errs.confirmPassword = 'Please confirm your password.';
    else if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          address: formData.address,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Registration failed. Please try again.');
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Success State ──────────────────────────────────────────────────────────
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-20">
        <div className="bg-white rounded-2xl shadow-soft border border-slate-100 p-10 text-center max-w-md w-full">
          <div className="w-20 h-20 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={42} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Registration Successful!</h2>
          <p className="text-slate-500 mb-8">
            Welcome, <strong>{formData.firstName}</strong>! Your patient account has been created.
            Our team will reach out to verify your details.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="btn-primary text-sm px-6 py-3">
              Go to Home
            </Link>
            <Link to="/book-appointment" className="btn-secondary text-sm px-6 py-3">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Helper: input wrapper ──────────────────────────────────────────────────
  const InputField = ({ id, name, type = 'text', label, placeholder, icon: Icon, required, children, extra }) => (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-700 block">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icon size={16} />
          </div>
        )}
        {children || (
          <input
            type={type}
            id={id}
            name={name}
            value={formData[name]}
            onChange={handleChange}
            placeholder={placeholder}
            className={`${Icon ? 'pl-9' : 'pl-4'} ${extra || ''} w-full rounded-xl border ${
              fieldErrors[name] ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'
            } px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none`}
          />
        )}
      </div>
      {fieldErrors[name] && (
        <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
          <AlertCircle size={12} /> {fieldErrors[name]}
        </p>
      )}
    </div>
  );

  // ── Main Form ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-50 text-primary-600 mb-4">
            <UserPlus size={28} />
          </div>
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-widest mb-2">
            Patient Portal
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Create Your Account
          </h1>
          <p className="text-slate-500 text-sm">
            Register as a patient to manage your appointments and health records.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-100 p-6 md:p-8">

          {/* Global error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm flex items-start gap-3 mb-6">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>

            {/* Section: Personal Info */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                Personal Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <InputField id="firstName" name="firstName" label="First Name" placeholder="e.g. Chileshe" icon={User} required />
                <InputField id="lastName" name="lastName" label="Last Name" placeholder="e.g. Mwansa" icon={User} required />
              </div>
            </div>

            {/* Section: Contact */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                Contact Details
              </h3>
              <div className="space-y-5">
                <InputField id="email" name="email" type="email" label="Email Address" placeholder="example@example.com" icon={Mail} required />
                <InputField id="phone" name="phone" type="tel" label="Phone Number" placeholder="+260 977 000 000" icon={Phone} required />
                <div className="space-y-1">
                  <label htmlFor="address" className="text-sm font-medium text-slate-700 block">
                    Home Address <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows="2"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street, Area, City"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Section: Health Profile */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                Health Profile
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Date of Birth */}
                <div className="space-y-1">
                  <label htmlFor="dateOfBirth" className="text-sm font-medium text-slate-700 block">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Calendar size={16} />
                    </div>
                    <input
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className={`pl-9 w-full rounded-xl border ${
                        fieldErrors.dateOfBirth ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'
                      } px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none`}
                    />
                  </div>
                  {fieldErrors.dateOfBirth && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {fieldErrors.dateOfBirth}
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div className="space-y-1">
                  <label htmlFor="gender" className="text-sm font-medium text-slate-700 block">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={`w-full rounded-xl border ${
                      fieldErrors.gender ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'
                    } px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none`}
                  >
                    <option value="" disabled>Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                  {fieldErrors.gender && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {fieldErrors.gender}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section: Security */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                Account Security
              </h3>
              <div className="space-y-5">

                {/* Password */}
                <div className="space-y-1">
                  <label htmlFor="password" className="text-sm font-medium text-slate-700 block">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock size={16} />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className={`pl-9 pr-10 w-full rounded-xl border ${
                        fieldErrors.password ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'
                      } px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {fieldErrors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-1">
                  <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 block">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <ShieldCheck size={16} />
                    </div>
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter your password"
                      className={`pl-9 pr-10 w-full rounded-xl border ${
                        fieldErrors.confirmPassword ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'
                      } px-4 py-3 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:bg-white transition-colors outline-none`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {fieldErrors.confirmPassword && (
                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {fieldErrors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary py-4 text-base font-semibold shadow-lg shadow-primary-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus size={18} />
                    Create My Account
                  </>
                )}
              </button>

              <p className="text-xs text-center text-slate-400 mt-4">
                By registering, you agree to our privacy policy. Your information is kept strictly confidential
                and will only be used for your dental care.
              </p>
            </div>

          </form>
        </div>

        {/* Footer link */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{' '}
          <Link to="/contact" className="text-primary-600 font-medium hover:underline">
            Contact us
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;
