// src/pages/Home.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaSmile, FaStar, FaCoffee, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import InsuranceLogos from '../components/InsuranceLogos';
import TestimonialSlider from '../components/TestimonialSlider';
import GallerySlideshow from '../components/GallerySlideshow';
import SubmitReview from '../components/SubmitReview';

const Home = () => {
  // Trigger slider refresh when a new review is submitted
  const [reviewsUpdated, setReviewsUpdated] = useState(false);

  return (
    <div className="bg-white">
      <HeroSection />

      {/* Services Preview Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-bold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Dental Services</h2>
            <p className="text-lg text-slate-600">
              From routine cleanings to advanced procedures, we offer a full range of dental treatments designed to keep your smile healthy and beautiful.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              icon={FaSmile} 
              title="General Dentistry" 
              description="Routine checkups, cleanings, and preventative care to maintain optimal oral health."
              delay={0}
            />
            <ServiceCard 
              icon={FaStar} 
              title="Teeth Whitening" 
              description="Professional whitening treatments for a brighter, more confident smile."
              delay={0.1}
            />
            <ServiceCard 
              icon={FaShieldAlt} 
              title="Orthodontics" 
              description="Traditional braces and clear aligners to straighten teeth and fix misalignments."
              delay={0.2}
            />
            <ServiceCard 
              icon={FaCoffee} 
              title="Dental Implants" 
              description="Permanent, natural-looking tooth replacements to restore function and aesthetics."
              delay={0.3}
            />
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
                <img 
                  src="/assets/photos/547497702_1118378750424428_6616104366162710653_n.jpg" 
                  alt="Dentist with patient" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-secondary-100 rounded-full mix-blend-multiply opacity-50 blur-2xl -z-10"></div>
              <div className="absolute -top-8 -left-8 w-48 h-48 bg-primary-100 rounded-full mix-blend-multiply opacity-50 blur-2xl -z-10"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-secondary-600 font-bold tracking-wider uppercase text-sm mb-4 block">About Our Clinic</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Changing the Way You Experience Dentistry</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                At Family Care Dental Surgery, we believe that a visit to the dentist shouldn't be stressful. That's why we've created a soothing environment combined with state-of-the-art technology to provide pain-free, exceptional care.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Over 15 years of dental excellence',
                  'State-of-the-art modern equipment',
                  'Comfortable, anxiety-free environment',
                  'Affordable care for the whole family'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                      <FaShieldAlt size={14} />
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-primary">
                Discover Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Insurances Offered */}
      <InsuranceLogos />

      {/* Submit Review Section */}
      <SubmitReview onNewReview={() => setReviewsUpdated((prev) => !prev)} />

      {/* Testimonials Slider */}
      <section id="reviews" className="py-20 relative overflow-hidden bg-primary-600 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Patients Say</h2>
            <p className="text-lg text-primary-100">
              Honest reviews from our valued patients.
            </p>
          </div>
          
          <TestimonialSlider key={reviewsUpdated ? 'updated' : 'initial'} />
        </div>
      </section>

      {/* Gallery Section */}
      <GallerySlideshow />

      {/* CTA / Location Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-3xl p-8 md:p-12 lg:p-16 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-12 shadow-soft">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to perfect your smile?</h2>
              <p className="text-lg text-slate-600 mb-8">
                Book your appointment today and take the first step towards a healthier, brighter smile. New patients welcome!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-appointment" className="btn-primary px-8">
                  Book Appointment Now
                </Link>
                <div className="flex items-center gap-3 text-slate-700 font-medium px-4">
                  <FaPhoneAlt className="text-primary-600" size={20} />
                  <a href="tel:+260977714754" className="hover:text-primary-600 transition-colors">+260 97771 47 54</a>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/3 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Visit Us</h4>
                  <p className="text-sm text-slate-500">Plot # 1724 Ngwerere Road, Chelston, Lusaka</p>
                </div>
              </div>
              
              <div className="aspect-video bg-slate-200 rounded-lg overflow-hidden relative group cursor-pointer">
                <iframe 
                  title="Clinic Location Preview"
                  className="absolute inset-0 w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846.5418129323145!2d28.3725453!3d-15.378051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19408c4e0d9b5b5b%3A0x6790757a7f459ba4!2sFamily%20Care%20Dental%20Surgery!5e0!3m2!1sen!2szm!4v1710150000000!5m2!1sen!2szm" 
                  loading="lazy" 
                  style={{ border: 0 }}
                ></iframe>
                <div className="absolute inset-0 bg-black/5 pointer-events-none group-hover:bg-black/0 transition-colors duration-300"></div>
              </div>
              
              <Link to="/contact" className="block text-center text-sm text-primary-600 font-medium mt-4 hover:text-primary-700 transition-colors">
                Get Directions →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;