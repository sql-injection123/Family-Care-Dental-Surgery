// src/components/InsuranceLogos.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const InsuranceLogos = () => {
  const insurances = [
    {
      name: 'Prudential',
      logo: '/assets/insurances/prudential.png',
      domain: 'prudential.com'
    },
    {
      name: 'One Life Insurance',
      logo: '/assets/insurances/onelife.png',
      domain: 'one.co.zm'
    },
    {
      name: 'SES Insurance',
      logo: '/assets/insurances/ses.png',
      domain: 'ses-unisure.com'
    },
    {
      name: 'Discovery Health',
      logo: '/assets/insurances/discovery.png',
      subtitle: 'Continuum & Vitality',
      domain: 'discovery.co.za'
    },
    {
      name: 'Orange by Madison',
      logo: '/assets/insurances/madison.png',
      domain: 'madison.co.zm'
    },
    {
      name: 'Medlink',
      logo: '/assets/insurances/medlink.png',
      domain: 'medlink.co.zm'
    },
    {
      name: 'Liberty',
      logo: '/assets/insurances/liberty.png',
      domain: 'liberty.co.za'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 font-medium text-xs uppercase tracking-wider mb-4 border border-primary-100">
            <ShieldCheck size={14} />
            <span>Direct Billing / Insurance</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Insurances We Accept
          </h2>
          <p className="text-lg text-slate-600">
            We partner with leading insurance companies to provide hassle-free direct billing, making quality dental care accessible and affordable.
          </p>
        </div>

        {/* Logos Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6 justify-center"
        >
          {insurances.map((ins, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -5,
                boxShadow: '0 12px 20px -8px rgba(0, 0, 0, 0.1)',
                borderColor: '#0ea5e9'
              }}
              className="bg-white rounded-2xl p-6 flex flex-col items-center justify-between border border-slate-100 transition-all duration-300 min-h-[160px] text-center"
            >
              {/* Logo Container */}
              <div className="h-16 w-full flex items-center justify-center mb-4">
                <img
                  src={ins.logo}
                  alt={`${ins.name} logo`}
                  className="max-h-full max-w-[85%] object-contain filter hover:brightness-105 transition-all duration-300"
                  onError={(e) => {
                    // Fallback to text if image fails to load
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              {/* Text Info */}
              <div>
                <h4 className="font-semibold text-slate-800 text-sm">{ins.name}</h4>
                {ins.subtitle && (
                  <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mt-0.5">
                    {ins.subtitle}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Insurance Info Card */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-100 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 shadow-soft">
          <div className="w-12 h-12 rounded-full bg-secondary-50 flex items-center justify-center text-secondary-600 shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div className="text-center sm:text-left">
            <h4 className="font-bold text-slate-900 text-base">Not sure if your policy covers your treatment?</h4>
            <p className="text-slate-600 text-sm mt-1">
              Bring your insurance card with you, or call us at <strong className="text-slate-900 font-semibold">+260 97771 47 54</strong> before your visit. Our team will verify your benefits and explain your coverage details.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InsuranceLogos;
