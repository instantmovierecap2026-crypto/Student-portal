import React from 'react';
import { Mail, Phone, Send, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export const DeveloperSection: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 dark:bg-gray-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-6 flex items-center gap-4">
              <img 
                src="https://i.postimg.cc/Bv0tdgJh/a-premium-corporate-logo-design-featurin-v-N8j-Lss-Wsycx-HTk-GT4as-Q-X7Hkqgyr-Sa6F8HUkp-R7H-Q-sd-(1).jpg" 
                alt="Ramoda Technologies Logo" 
                className="h-16 w-16 rounded-xl object-cover shadow-md"
              />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">RAMODA TECHNOLOGIES</h2>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider">Innovating Education</p>
              </div>
            </div>
            
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
              We specialize in creating high-performance, secure academic systems. If you need this system for your school, contact us by email or Telegram.
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="mailto:ramodatechnologies@gmail.com"
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all hover:shadow-md dark:bg-gray-800 dark:text-gray-200"
              >
                <Mail size={18} className="text-blue-500" />
                Email Us
              </a>
              <a 
                href="tel:+251993253633"
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all hover:shadow-md dark:bg-gray-800 dark:text-gray-200"
              >
                <Phone size={18} className="text-green-500" />
                +251 993 253 633
              </a>
              <a 
                href="https://t.me/Rtdart"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all hover:shadow-md dark:bg-gray-800 dark:text-gray-200"
              >
                <Send size={18} className="text-blue-400" />
                Telegram
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl dark:border-gray-800 dark:bg-gray-950"
          >
            <div className="flex items-center gap-6">
              <img 
                src="https://i.postimg.cc/Y0yKdbbg/IMG-20260517-213404-358.jpg" 
                alt="Nahom Debebe" 
                className="h-24 w-24 rounded-2xl border-4 border-gray-50 object-cover shadow-lg dark:border-gray-900"
              />
              <div>
                <span className="mb-1 inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Founder</span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Nahom Debebe</h3>
                <p className="text-gray-600 dark:text-gray-400">Lead Visionary & Engineer</p>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-900">
                <p className="text-xs text-gray-500 uppercase">Expertise</p>
                <p className="font-semibold text-gray-900 dark:text-white">Web Architecture</p>
              </div>
              <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-900">
                <p className="text-xs text-gray-500 uppercase">Mission</p>
                <p className="font-semibold text-gray-900 dark:text-white">Digital Schools</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-medium tracking-widest text-gray-400 uppercase">
          CHERCHER SECONDARY SCHOOL © {new Date().getFullYear()}
        </p>
        <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
          System Developed by <span className="text-gray-900 dark:text-white">Ramoda Technologies</span>
        </p>
      </div>
    </footer>
  );
};
