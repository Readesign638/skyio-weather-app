// src/pages/Contact.js
import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, AlertCircle, User, Mail, MessageSquare, Loader2, MapPin, Phone, Clock, Award } from 'lucide-react';

// EmailJS configuration from environment variables
const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'realeboha',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_jyp0b9g',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'RBWvcJ7fu2fBXCY8N'
};

const Contact = () => {
  const form = useRef();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.user_name || !formData.user_email || !formData.message) {
      setError('Please fill in all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    if (!emailRegex.test(formData.user_email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const templateParams = {
        user_name: formData.user_name,
        user_email: formData.user_email,
        message: formData.message,
        reply_to: formData.user_email,
        year: new Date().getFullYear(),
        submitted_at: new Date().toLocaleString()
      };

      const result = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        EMAILJS_CONFIG.publicKey
      );

      if (result.text === 'OK') {
        setSubmitted(true);
        // Clear React state tracking values
        setFormData({ user_name: '', user_email: '', message: '' });
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      setError('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
    setFormData({ user_name: '', user_email: '', message: '' });
  };

  // SEO: Page title and description
  const pageTitle = 'Contact Us | Sky.IO Weather';
  const pageDescription = 'Get in touch with Sky.IO. Have questions about our weather API, tech stack, or want to collaborate? Send us a message and we\'ll respond within 24 hours.';

  if (submitted) {
    return (
      <>
        <Helmet>
          <title>Message Sent | Sky.IO Contact</title>
          <meta name="description" content="Your message has been sent successfully. We'll get back to you within 24 hours." />
          <meta name="robots" content="noindex" />
        </Helmet>
        <div className="max-w-2xl mx-auto py-12 animate-fade-in">
          <div className="text-center p-12 bg-white/10 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-400" size={40} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Message Sent! 🚀</h2>
            <p className="text-white/80 mt-2 text-lg">Thank you for reaching out!</p>
            <p className="text-white/60 mt-2">We'll get back to you within 24 hours.</p>
            <button 
              onClick={handleReset} 
              className="mt-8 text-blue-400 font-semibold underline hover:no-underline transition-all"
            >
              Send another message →
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="contact, weather API support, Sky.IO contact, weather platform support" />
        <meta name="author" content="Sky.IO Weather" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Get in Touch</h1>
          <p className="text-white/70 text-lg">Have questions? We'd love to hear from you.</p>
          <div className="w-20 h-1 bg-blue-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info Section */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Award size={24} className="text-blue-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Contact Information</h2>
                  <p className="text-white/60 text-sm">Let's discuss your project</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <ContactInfoItem icon={<MapPin size={18} />} title="Location" content="Global" />
                <ContactInfoItem icon={<Mail size={18} />} title="Email" content="realebohasekhitlane@gmail.com" link="mailto:realebohasekhitlane@gmail.com" />
                <ContactInfoItem icon={<Phone size={18} />} title="Phone" content="+266 59325969" link="tel:+26659325969" />
                <ContactInfoItem icon={<Clock size={18} />} title="Response Time" content="Within 24 hours" />
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="font-bold text-white mb-4">Business Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Monday - Friday</span>
                  <span className="font-semibold text-white">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Saturday</span>
                  <span className="font-semibold text-white">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Sunday</span>
                  <span className="font-semibold text-white">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 -mt-6 -mx-6 px-6 py-4 rounded-t-2xl mb-6">
              <h2 className="text-xl font-bold text-white">Send a Message</h2>
              <p className="text-white/80 text-sm">We'll get back to you within 24 hours</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center gap-3 animate-slide-in">
                <AlertCircle className="text-red-400" size={20} />
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <form ref={form} onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  <User size={14} className="inline mr-1" />
                  Full Name *
                </label>
                <input 
                  type="text" 
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  required 
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  <Mail size={14} className="inline mr-1" />
                  Email Address *
                </label>
                <input 
                  type="email" 
                  name="user_email"
                  value={formData.user_email}
                  onChange={handleChange}
                  required 
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  <MessageSquare size={14} className="inline mr-1" />
                  Message *
                </label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all resize-none"
                  placeholder="Tell us about your project or question..."
                />
                <p className="text-xs text-white/40 mt-2 text-right">
                  {formData.message.length}/1000 characters
                </p>
              </div>
              
              <button 
                type="submit" 
                disabled={loading}
                className={`w-full font-bold py-4 rounded-xl transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                  loading 
                    ? 'bg-gray-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg hover:scale-[1.02]'
                } text-white`}
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-xs text-center text-white/40 mt-4">
                By submitting, you agree to our privacy policy. Your information is secure.
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

// Contact Info Item Component
const ContactInfoItem = ({ icon, title, content, link }) => {
  const ContentWrapper = link ? 'a' : 'div';
  
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/10 transition-all group">
      <div className="text-blue-400 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">{title}</p>
        <ContentWrapper 
          href={link}
          className="text-white font-medium hover:text-blue-400 transition-colors"
        >
          {content}
        </ContentWrapper>
      </div>
    </div>
  );
};

export default Contact;