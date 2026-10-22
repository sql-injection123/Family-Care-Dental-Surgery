// src/pages/About.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, Award, Users, HeartHandshake, 
  Sparkles, Clock, CheckCircle2, PhoneCall 
} from "lucide-react";
import { Link } from "react-router-dom";
import CountUp from "../components/CountUp";

const About = () => {
  const [happyPatients, setHappyPatients] = useState(3500);
  const yearsExperience = new Date().getFullYear() - 2010; // clinic founded 2010

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews");
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setHappyPatients(3500 + data.length);
        }
      } catch (err) {
        console.warn("Could not load dynamic reviews count:", err);
      }
    };
    fetchReviews();
  }, []);

  const coreValues = [
    {
      icon: Sparkles,
      title: "Modern Technology",
      description: "Equipped with digital imaging and gentle modern tools to make your treatments quick, accurate, and comfortable."
    },
    {
      icon: Users,
      title: "Family First",
      description: "Compassionate, patient-centered care suited for every family member—from toddler's first teeth to adult implants."
    },
    {
      icon: ShieldCheck,
      title: "Direct Insurance Billing",
      description: "Registered with top Zambian and regional health insurers for zero-stress claims and direct billing."
    },
    {
      icon: HeartHandshake,
      title: "Transparent & Honest",
      description: "Clear explanations, upfront pricing, and personalized treatment options without surprise fees."
    }
  ];

  const teamMembers = [
    {
      name: "Dr. Lead Surgeon",
      role: "Principal Dental Surgeon & Clinical Director",
      bio: "With over 15 years of surgical excellence in Lusaka, dedicated to gentle restorative care, cosmetic transformations, and painless extractions.",
      avatar: "/assets/photos/547497702_1118378750424428_6616104366162710653_n.jpg"
    },
    {
      name: "Dental Hygienist & Therapist",
      role: "Oral Health & Preventative Specialist",
      bio: "Passionate about preventative care, thorough deep cleanings, teeth whitening, and making nervous patients feel right at ease.",
      avatar: "/assets/photos/568122350_1147463520849284_4825203897297683304_n.jpg"
    },
    {
      name: "Patient Care Coordinator",
      role: "Front Desk & Insurance Relations",
      bio: "Ensures seamless scheduling, insurance claim verification, and a warm, stress-free welcome from the moment you arrive.",
      avatar: "/assets/photos/590780918_1179826917612944_3268785044296802858_n.jpg"
    }
  ];

  return (
    <div className="bg-white pt-20">
      {/* Hero Header */}
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
            alt="Clinic interior"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="text-secondary-400 font-bold uppercase tracking-wider text-xs block mb-3">
              About Our Clinic
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Family Care Dental Surgery
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Committed to providing exceptional dental care for the whole family in a modern, comfortable, and compassionate environment in Lusaka.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Clinic Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Our Story & Mission
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Founded in 2010, Family Care Dental Surgery was established with a simple yet powerful mission: to make high-quality dentistry accessible, comfortable, and stress-free for families across Chelston and greater Lusaka.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We understand that many people experience anxiety when visiting the dentist. That's why we have carefully designed every aspect of our practice—from our welcoming reception area to our gentle treatment techniques—to ensure your complete comfort and peace of mind.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
                  <h3 className="text-4xl font-bold text-primary-600 mb-2">
                    <CountUp end={happyPatients} duration={2000} />+
                  </h3>
                  <p className="text-slate-700 font-medium">Happy Patients</p>
                </div>
                <div className="bg-secondary-50 p-6 rounded-2xl border border-secondary-100">
                  <h3 className="text-4xl font-bold text-secondary-600 mb-2">
                    <CountUp end={yearsExperience} duration={2000} />+
                  </h3>
                  <p className="text-slate-700 font-medium">Years Experience</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="/assets/photos/544906091_1110957494499887_116614962060669844_n.jpg"
                alt="Dental surgery operatory"
                className="w-full h-72 object-cover rounded-2xl shadow-md mt-8"
              />
              <img
                src="/assets/photos/547497702_1118378750424428_6616104366162710653_n.jpg"
                alt="Doctor with smiling patient"
                className="w-full h-72 object-cover rounded-2xl shadow-md"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-bold uppercase tracking-wider text-xs block mb-3">
              Why Patients Trust Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Exceptional Care, Every Visit
            </h2>
            <p className="text-slate-600 text-lg">
              We combine modern clinical methods with warm, personalized attention so you always feel in safe hands.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-5">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{val.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-secondary-600 font-bold uppercase tracking-wider text-xs block mb-3">
              Our Dental Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Caring Professionals Dedicated to Your Smile
            </h2>
            <p className="text-slate-600 text-lg">
              Meet our team of licensed practitioners committed to providing gentle, high-quality dental care.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                    <p className="text-sm font-semibold text-primary-600 mb-3">{member.role}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Action Banner */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to visit our friendly clinic?</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Book an appointment online or call us directly. We are happy to welcome new patients and families!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/book-appointment" className="btn-secondary text-primary-700 bg-white hover:bg-slate-50 px-8 py-3.5 font-semibold">
              Book Appointment
            </Link>
            <a href="tel:+260977714754" className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white font-medium px-8 py-3.5 rounded-full transition-colors">
              <PhoneCall size={18} />
              +260 97771 47 54
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
