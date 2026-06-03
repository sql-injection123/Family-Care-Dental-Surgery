import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Users } from "lucide-react";
import CountUp from "../components/CountUp";

const About = () => {
  const [happyPatients, setHappyPatients] = useState(0);
  const yearsExperience = new Date().getFullYear() - 2010; // clinic founded 2010

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews");
        if (!res.ok) throw new Error("Failed to fetch reviews");
        const data = await res.json();
        setHappyPatients(data.length);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReviews();
  }, []);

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
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Family Care Dental Surgery
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Committed to providing exceptional dental care for the whole family in a modern, comfortable, and compassionate environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Clinic Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Our Story & Mission
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Founded in 2010, Family Care Dental Surgery was established with a simple yet powerful mission: to make high-quality dentistry accessible, comfortable, and stress-free for families in our community.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We understand that many people experience anxiety when visiting the dentist. That's why we have carefully designed every aspect of our practice—from our welcoming reception area to our gentle treatment techniques—to ensure your comfort and peace of mind.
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
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Dental equipment"
                className="w-full h-64 object-cover rounded-2xl shadow-md mt-12"
              />
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Happy patient"
                className="w-full h-64 object-cover rounded-2xl shadow-md"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      {/* ...keep this section the same... */}

      {/* Meet the Team */}
      {/* ...keep this section the same... */}

    </div>
  );
};

export default About;