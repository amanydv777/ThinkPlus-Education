'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export function About() {
  const milestones = [
    {
      year: '2021',
      title: 'The Start',
      description:
        'A group of IIM Udaipur students founded ThinkPlus Education in their hostel room with a vision to provide quality education to K-12 students.',
    },
    {
      year: '2022',
      title: 'Offline Centre',
      description:
        'Opened our first offline centre in Vizag to provide digital training and offline experience for students.',
    },
    {
      year: '2023',
      title: 'Taste of Success',
      description:
        'Our first batch of IPMAT students got 14 IIM calls, and 3 Symbiosis calls. The success motivated us to expand.',
    },
    {
      year: '2024',
      title: 'Expansion',
      description:
        'Expanded infrastructure and achieved 70+ IIM calls. Now serving 10,000+ students across India.',
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="max-w-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Journey</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From a hostel room to serving thousands of students across India
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-indigo-600 to-purple-600" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-8 items-center`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-shadow">
                    <div className="text-indigo-600 dark:text-indigo-400 font-bold text-lg mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{milestone.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center border-4 border-white dark:border-slate-950 shadow-lg">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>

                {/* Spacer */}
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { number: '10K+', label: 'Students Trained' },
            { number: '95%', label: 'Success Rate' },
            { number: '70+', label: 'IIM Calls' },
            { number: '3+', label: 'Years of Excellence' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border border-indigo-200 dark:border-indigo-800"
            >
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
