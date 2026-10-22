// src/pages/HeroSection.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, PhoneCall, ShieldCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import CountUp from '../components/CountUp';

const HeroSection = () => {
  const [reviewCount, setReviewCount] = useState(150);
  const happyPatients = 3500;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews');
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setReviewCount(150 + data.length);
        }
      } catch (err) {
        console.warn('Could not fetch reviews, using default stats:', err);
      }
    };
    fetchReviews();
  }, []);

  return (
    <div className="relative bg-white pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-50 rounded-bl-[100px] -z-10 transform translate-x-1/4"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary-50 rounded-full blur-3xl opacity-50 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-medium text-sm mb-6">
              <ShieldCheck size={18} />
              <span>Caring for your smile</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Quality Dental Care <br/>
              <span className="text-primary-600 relative">
                for the Whole Family
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary-300 opacity-60" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.00034 6.88334C68.9507 -1.21651 136.877 -1.82285 203.951 6.88334" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              Experience modern, pain-free dentistry with our expert team. We are dedicated to providing comprehensive care in a welcoming and comfortable environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to="/book-appointment" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto shadow-lg shadow-primary-500/30">
                <Calendar size={20} className="mr-2" />
                Book Appointment
              </Link>
              <a href="tel:+260977714754" className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
                <PhoneCall size={20} className="mr-2" />
                Call Now
              </a>
            </div>

            {/* Quick Stats/Features */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    <CountUp end={reviewCount} duration={2000} />+ Reviews
                  </h4>
                  <p className="text-sm text-slate-500">5-Star Rated Care</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary-50 flex items-center justify-center text-secondary-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Happy Patients</h4>
                  <p className="text-sm text-slate-500">
                    <CountUp end={happyPatients} duration={2000} />+ smiles cared for
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image/Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="relative w-full max-w-md lg:max-w-full aspect-[4/5] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden shadow-2xl z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                <img 
                  src="/assets/photos/546539357_1118378737091096_8214183341256324701_n.jpg" 
                  alt="Family Care Dental Clinic" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Floating Element – review count */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-12 -left-8 bg-white p-4 rounded-xl shadow-xl z-20 hidden md:flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Trusted by</p>
                <p className="text-sm font-bold text-slate-900">
                  <CountUp end={happyPatients} duration={2000} />+ Happy Patients
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;