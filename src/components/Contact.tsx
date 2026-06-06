import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, Copy, Check, Send, AlertTriangle, MapPin, Sparkles } from 'lucide-react';

interface ContactProps {
  isDarkMode: boolean;
}

export default function Contact({ isDarkMode }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const contactEmail = 'yadavrajkumar73170@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section
      id="contact"
      className={`py-20 md:py-24 transition-colors duration-300 ${
        isDarkMode ? 'bg-[#050505] text-slate-100' : 'bg-[#f4f6fa] text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 ${
              isDarkMode ? 'bg-purple-950/40 text-purple-400 border border-purple-900/40' : 'bg-purple-50 text-purple-755'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-3xl md:text-4xl font-extrabold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Contact Me
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* content split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-12 xl:col-span-5 space-y-6"
          >
            <h3 className={`text-xl font-bold tracking-tight mb-4 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
              Contact Information
            </h3>

            {/* Direct Cards */}
            <div className="space-y-4">
              
              {/* Location Card */}
              <div className={`p-5 rounded-3xl border flex gap-4 ${
                isDarkMode ? 'bento-card' : 'bento-card-light'
              }`}>
                <div className={`p-3 rounded-xl flex-shrink-0 self-start ${
                  isDarkMode ? 'bg-[#050505] border border-slate-800 text-purple-400' : 'bg-white shadow-sm border border-slate-100 text-purple-650'
                }`}>
                  <MapPin className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className={`font-mono text-[10px] uppercase tracking-wider mb-1 ${isDarkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                    Based In
                  </h4>
                  <p className={`text-base font-semibold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                    India
                  </p>
                </div>
              </div>

              {/* Email Address block with Quick Copy to Clipboard */}
              <div className={`p-5 rounded-3xl border flex gap-4 relative group overflow-hidden ${
                isDarkMode ? 'bento-card' : 'bento-card-light'
              }`}>
                <div className={`p-3 rounded-xl flex-shrink-0 self-start ${
                  isDarkMode ? 'bg-[#050505] border border-slate-800 text-purple-400' : 'bg-white shadow-sm border border-slate-100 text-purple-650'
                }`}>
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-grow min-w-0 pr-10">
                  <h4 className={`font-mono text-[10px] uppercase tracking-wider mb-1 ${isDarkMode ? 'text-slate-550' : 'text-slate-450'}`}>
                    Direct Email
                  </h4>
                  <a
                    id="contact-email-link"
                    href={`mailto:${contactEmail}`}
                    className={`text-base font-semibold block truncate hover:text-purple-500 transition-colors ${isDarkMode ? 'text-white' : 'text-slate-850'}`}
                  >
                    {contactEmail}
                  </a>
                </div>

                {/* Interactive Copy button */}
                <button
                  id="contact-copy-email-btn"
                  onClick={handleCopyEmail}
                  className={`absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-xl border transition-all duration-300 ${
                    copied
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-450'
                      : isDarkMode
                      ? 'bg-[#050505] border-slate-800 text-slate-405 hover:text-white hover:bg-slate-900'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-slate-905 hover:bg-slate-50 shadow-sm'
                  }`}
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Social Channels card */}
              <div className={`p-5 rounded-3xl border ${
                isDarkMode ? 'bento-card' : 'bento-card-light'
              }`}>
                <h4 className={`font-mono text-[10px] uppercase tracking-wider mb-4 ${isDarkMode ? 'text-slate-555' : 'text-slate-450'}`}>
                  Profiles & Channels
                </h4>
                
                <div className="flex gap-4">
                  <a
                    id="contact-social-github"
                    href="https://github.com/rajcoderCL"
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono uppercase transition-all duration-305 ${
                      isDarkMode
                        ? 'border-slate-800 bg-[#050505] hover:bg-slate-900 text-slate-300 hover:text-white'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Github className="w-4 h-4 text-purple-500" />
                    <span>GitHub</span>
                  </a>

                  <a
                    id="contact-social-linkedin"
                    href="https://www.linkedin.com/in/rajkumar-yadav-353ab8293"
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono uppercase transition-all duration-305 ${
                      isDarkMode
                        ? 'border-slate-800 bg-[#050505] hover:bg-slate-900 text-slate-300 hover:text-white'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Linkedin className="w-4 h-4 text-blue-500" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Dynamic Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-12 xl:col-span-7"
          >
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDarkMode ? 'bento-card' : 'bento-card-light shadow-md shadow-slate-100/30'
            }`}>
              <h3 className={`text-xl font-bold tracking-tight mb-6 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                Drop Me a Message
              </h3>

              <form id="contact-portfolio-form" onSubmit={handleSubmit} className="space-y-5">
                {/* Name field */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className={`text-[11px] font-mono uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Your Name <span className="text-purple-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-1 ${
                      isDarkMode
                        ? 'bg-[#050505] border-slate-800 text-white focus:border-purple-550 focus:ring-purple-500/20'
                        : 'bg-white border-slate-205 text-slate-900 focus:border-purple-500 focus:ring-purple-500/15'
                    }`}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Email field */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className={`text-[11px] font-mono uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Your Email <span className="text-purple-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-1 ${
                      isDarkMode
                        ? 'bg-[#050505] border-slate-800 text-white focus:border-purple-555 focus:ring-purple-500/20'
                        : 'bg-white border-slate-205 text-slate-900 focus:border-purple-500 focus:ring-purple-500/15'
                    }`}
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className={`text-[11px] font-mono uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-1 ${
                      isDarkMode
                        ? 'bg-[#050505] border-slate-800 text-white focus:border-purple-550 focus:ring-purple-500/20'
                        : 'bg-white border-slate-205 text-slate-900 focus:border-purple-500 focus:ring-purple-500/15'
                    }`}
                    placeholder="What is this regarding?"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className={`text-[11px] font-mono uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Message <span className="text-purple-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-1 ${
                      isDarkMode
                        ? 'bg-[#050505] border-slate-800 text-white focus:border-purple-550 focus:ring-purple-500/20'
                        : 'bg-white border-slate-205 text-slate-900 focus:border-purple-500 focus:ring-purple-500/15'
                    }`}
                    placeholder="Type your message here..."
                    required
                  />
                </div>

                {/* Submitting Notification block */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      id="form-success-container"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 text-xs sm:text-sm flex gap-3 items-center text-left"
                    >
                      <Sparkles className="w-5 h-5 text-emerald-500 flex-shrink-0 animate-spin" />
                      <div>
                        <strong className="font-bold">Message Sent Successfully!</strong>
                        <p className="mt-0.5 opacity-90">Thank you for writing. Rajkumar Yadav will respond to your inquiry shortly.</p>
                      </div>
                    </motion.div>
                  )}

                  {submitStatus === 'error' && (
                    <motion.div
                      id="form-error-container"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs sm:text-sm flex gap-3 items-center text-left"
                    >
                      <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                      <div>
                        <strong className="font-bold">Incomplete Parameters!</strong>
                        <p className="mt-0.5 opacity-90">Please fill out all required fields (Name, Email, and Message) to send an inquiry.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer ${
                    isSubmitting
                      ? 'bg-purple-650/50 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg hover:shadow-purple-500/20'
                  }`}
                >
                  <Send className={`w-4 h-4 ${isSubmitting ? 'animate-ping' : ''}`} />
                  <span>{isSubmitting ? 'Sending Message...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
