'use client';

import { motion } from 'framer-motion';
import { Users, Zap, Target, Award } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Personalized Attention',
    description:
      'Weekly one-on-one mentoring sessions with expert faculty. We help you overcome weaknesses and reach your full potential.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Zap,
    title: 'Innovative Teaching',
    description:
      'Revolutionary technology-driven classes with online quizzes and mock tests to enhance student performance and engagement.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Target,
    title: 'Focus on Fundamentals',
    description:
      'Comprehensive study material and expert guidance to help students deeply understand fundamental concepts and excel in exams.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Award,
    title: 'Outcome-Oriented',
    description:
      'Structured curriculum with weekly feedback sessions. Track your progress and ensure consistent improvement.',
    color: 'from-emerald-500 to-teal-500',
  },
];

export function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="features" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Values</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            What sets ThinkPlus apart in the competitive exam preparation landscape
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-white dark:bg-slate-800 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10`}
                />

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Border */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 w-0 group-hover:w-full transition-all duration-300" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
