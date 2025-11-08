'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const services = [
  {
    title: 'CAT',
    subtitle: 'Gateway to Management Careers',
    description:
      'Comprehensive CAT preparation designed to boost your percentile. Expert-crafted curriculum with regular mock tests and personalized feedback.',
    color: 'from-emerald-500 to-teal-500',
    icon: '🎯',
  },
  {
    title: 'IPMAT',
    subtitle: 'Headstart to Management Careers',
    description:
      'Specialized IPMAT curriculum for aspiring IIM undergraduates. Personalized coaching to shape well-rounded management professionals.',
    color: 'from-violet-500 to-purple-500',
    icon: '📚',
  },
  {
    title: 'CLAT',
    subtitle: 'Oriented Programs',
    description:
      'Comprehensive CLAT preparation to help you excel in law entrance exams. Expert guidance and rigorous practice sessions included.',
    color: 'from-rose-500 to-red-500',
    icon: '⚖️',
  },
  {
    title: 'IQ+',
    subtitle: 'Build Your IQ',
    description:
      'Specialized program to enhance your analytical and logical reasoning skills. Perfect for competitive exam aspirants.',
    color: 'from-cyan-500 to-blue-500',
    icon: '🧠',
  },
];

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="section-padding">
      <div className="max-w-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Specialized courses crafted by IIM graduates and expert faculty for your success
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative bg-white dark:bg-slate-800 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-100 dark:border-slate-700"
            >
              {/* Gradient Background */}
              <div
                className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full blur-3xl -z-10`}
              />

              {/* Icon */}
              <div className="text-5xl mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className={`text-3xl font-bold mb-1 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                {service.title}
              </h3>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-4">
                {service.subtitle}
              </p>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* CTA */}
              <button className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold group/btn hover:gap-3 transition-all">
                Learn More
                <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Services */}
        <motion.div
          className="mt-12 p-8 bg-gradient-to-r from-indigo-600/10 to-purple-600/10 dark:from-indigo-600/5 dark:to-purple-600/5 rounded-2xl border border-indigo-200 dark:border-indigo-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold mb-4">Career Counselling</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Personalized career guidance to help you make informed decisions about your future. Our experts provide insights into various career paths and help you choose the right one.
          </p>
          <button className="btn-primary">Get Career Guidance</button>
        </motion.div>
      </div>
    </section>
  );
}
