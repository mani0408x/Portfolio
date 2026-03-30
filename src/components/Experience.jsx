import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FiBriefcase } from 'react-icons/fi';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:flex md:justify-between items-center mb-6 relative">
                <div className="md:w-1/3 text-left md:text-right md:pr-12">
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-lg md:text-xl block">
                    {exp.duration}
                  </span>
                </div>

                <div className="absolute left-0 md:left-1/3 md:-ml-6 w-12 h-12 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900 flex items-center justify-center z-10 shadow-lg">
                  <FiBriefcase className="text-white w-5 h-5" />
                </div>
                
                {/* Vertical Line */}
                <div className="hidden md:block absolute left-1/3 bottom-0 top-12 md:-ml-0.5 w-1 bg-gray-200 dark:bg-gray-700 h-full -z-0"></div>

                <div className="md:w-2/3 md:pl-12 mt-4 md:mt-0 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {exp.title}
                  </h3>
                  <h4 className="text-xl text-blue-600 dark:text-blue-400 mb-4 font-medium">
                    {exp.company}
                  </h4>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
                    {exp.description.map((desc, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
