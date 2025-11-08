'use client';

import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-black text-slate-100">
      <div className="max-w-container section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">T+</span>
              </div>
              <span className="font-bold text-lg">ThinkPlus</span>
            </div>
            <p className="text-slate-400 mb-6">
              Empowering students to achieve their dreams through expert-led education and personalized mentoring.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Youtube, href: '#' },
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-indigo-600 flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {['CAT', 'IPMAT', 'CLAT', 'IQ+', 'Career Counselling'].map(
                (service) => (
                  <li key={service}>
                    <Link
                      href="#"
                      className="text-slate-400 hover:text-indigo-400 transition-colors"
                    >
                      {service}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Blog', 'Testimonials', 'Contact', 'Privacy Policy'].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-slate-400 hover:text-indigo-400 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-1" />
                <span className="text-slate-400">
                  ThinkPlus Education, 45-56-03/5/4, near Axis Bank, Narasimhanagar, Akkayyapalem, Visakhapatnam, Andhra Pradesh 530024
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <a
                  href="tel:+919591400055"
                  className="text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  +91 9591400055
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <a
                  href="mailto:support@thinkpluseducation.com"
                  className="text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  support@thinkpluseducation.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {currentYear} ThinkPlus Education. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="#"
                className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
