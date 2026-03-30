import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';

const Hero = () => {
  const { name, role, intro, github, linkedin, email, resumeLink } = portfolioData.personal;

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400 opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
      <div className="absolute top-40 right-10 w-64 h-64 bg-purple-400 opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-64 h-64 bg-pink-400 opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
        <motion.div 
          className="flex-1"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4 block">
            Hi, my name is
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
            {name}.
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-500 dark:text-gray-400 mb-6">
            {role}.
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-8 mx-auto md:mx-0 leading-relaxed">
            I build exceptional and accessible digital experiences. Passionate about problem-solving through software engineering, exploring data analysis, and pushing the boundaries of machine learning.
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a 
              href={resumeLink} 
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors dark:bg-blue-600 dark:hover:bg-blue-500 group"
            >
              Download Resume
              <FiDownload className="ml-2 -mr-1 w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </a>
            
            <div className="flex items-center space-x-4 ml-4">
              <a href={github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-all hover:-translate-y-1">
                <FiGithub className="w-6 h-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-all hover:-translate-y-1">
                <FiLinkedin className="w-6 h-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href={`mailto:${email}`} className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-all hover:-translate-y-1">
                <FiMail className="w-6 h-6" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="flex-1 hidden md:flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-72 h-72 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-blue-600 rounded-full transform rotate-6 scale-105 opacity-20 dark:opacity-30"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-full shadow-xl overflow-hidden group border-4 border-white dark:border-gray-800 p-1">
              <img src="/profile.jpg" alt="Shailendra Mani Pandey" className="w-full h-full object-cover rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
