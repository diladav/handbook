'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Book,
  Sparkles,
  CheckCircle2,
  FileText,
  Palette,
  Lock,
  Users,
  Download,
  Shield,
  Zap,
  BarChart3,
  ChevronDown,
} from 'lucide-react';

export default function LandingPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const faqItems = [
    {
      question: 'What\'s included in the handbook?',
      answer:
        'HandbookForge includes 14 customizable sections covering company culture, policies, code of conduct, benefits, and more. Our AI generates initial content tailored to your company size and industry, which you can then refine.',
    },
    {
      question: 'What export formats are supported?',
      answer:
        'You can export your handbook as PDF, Google Docs, Notion, or Word format. Each format is optimized for readability and shareability with your team.',
    },
    {
      question: 'Can I customize the content and branding?',
      answer:
        'Absolutely! You can customize all content, add your company logo, select brand colors, and adjust the tone to match your company culture. The handbook is fully editable and yours to own.',
    },
    {
      question: 'Is the handbook legally compliant?',
      answer:
        'HandbookForge generates content based on best practices and includes compliance checkpoints. However, we recommend having your legal team review the final handbook to ensure compliance with your specific jurisdiction.',
    },
    {
      question: 'What\'s your refund policy?',
      answer:
        'We offer a 30-day money-back guarantee. If you\'re not satisfied with HandbookForge, simply request a refund for a full return of your $39 purchase.',
    },
    {
      question: 'How does the AI personalization work?',
      answer:
        'You tell us about your company through a simple questionnaire. Our AI learns about your industry, size, culture, and values, then generates personalized handbook content that resonates with your team.',
    },
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Content',
      description: 'Generate professional handbook sections in seconds with intelligent AI that understands your industry.',
    },
    {
      icon: Palette,
      title: 'Your Brand, Your Tone',
      description: 'Fully customize colors, fonts, and writing style to match your company culture perfectly.',
    },
    {
      icon: Book,
      title: '14 Customizable Sections',
      description: 'From company culture to benefits, policies to professional development opportunities.',
    },
    {
      icon: Download,
      title: 'Multiple Export Formats',
      description: 'Download as PDF, Word, Google Docs, or Notion. Share however you want.',
    },
    {
      icon: Shield,
      title: 'Legal Compliance Ready',
      description: 'Built on compliance best practices with checkpoints to guide you through critical policies.',
    },
    {
      icon: Users,
      title: 'Built by HR Experts',
      description: 'Created with input from seasoned HR professionals and organizational development specialists.',
    },
  ];

  const testimonials = [
    {
      quote:
        'HandbookForge saved us weeks of work. What usually takes months now takes hours. Our team loves how polished it looks.',
      name: 'Sarah Chen',
      title: 'HR Manager',
      company: 'TechStart AI',
    },
    {
      quote:
        'The AI understood our startup culture perfectly. We barely had to change anything. It\'s like it was written just for us.',
      name: 'Marcus Johnson',
      title: 'People Operations Lead',
      company: 'Velocity Labs',
    },
    {
      quote:
        'Worth every penny. We used it as our foundation and customized from there. Professional quality at a fraction of the cost.',
      name: 'Emily Rodriguez',
      title: 'Founder',
      company: 'Creator Studio Co',
    },
  ];

  const howItWorks = [
    {
      number: 1,
      title: 'Tell Us About Your Company',
      description: 'Answer a quick questionnaire about your company culture, size, industry, and values.',
      icon: Zap,
    },
    {
      number: 2,
      title: 'Customize Your Sections',
      description: 'Refine AI-generated content, add your branding, and organize sections your way.',
      icon: BarChart3,
    },
    {
      number: 3,
      title: 'Download Your Handbook',
      description: 'Export in your preferred format and share with your team immediately.',
      icon: Download,
    },
  ];

  return (
    <div className="bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 glass-card border-b border-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Book className="w-6 h-6 text-brand-600" />
              <span className="text-xl font-bold gradient-text">HandbookForge</span>
            </div>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-ink-600 hover:text-ink-900 transition-colors font-medium">
                How it works
              </a>
              <a href="#pricing" className="text-ink-600 hover:text-ink-900 transition-colors font-medium">
                Pricing
              </a>
              <a href="#faq" className="text-ink-600 hover:text-ink-900 transition-colors font-medium">
                FAQ
              </a>
            </div>

            {/* CTA Button */}
            <a href="/builder" className="btn-primary">
              Build Your Handbook <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-900">✨ Trusted by 2,000+ HR teams</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-6"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-ink-950 mb-4 leading-tight">
              Your Company Handbook,
              <br />
              Built in <span className="gradient-text">Minutes</span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-xl text-ink-600 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            AI-powered handbook builder that creates professional, customized company handbooks. No templates, no guessing—
            just smart content tailored to your team.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a href="/builder" className="btn-primary text-lg px-8 py-4">
              Start Building — $39 <ArrowRight className="w-5 h-5" />
            </a>
            <a href="/example" className="btn-secondary text-lg px-8 py-4">
              See Example
            </a>
          </motion.div>

          {/* Handbook Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center"
          >
            <div className="w-full max-w-2xl">
              {/* Floating Card with Handbook Preview */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="card bg-gradient-to-br from-brand-50 to-blue-50 p-8 shadow-2xl"
                style={{ transform: 'rotateY(-5deg)' }}
              >
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-brand-200">
                  <Book className="w-5 h-5 text-brand-600" />
                  <h3 className="font-bold text-ink-950">Company Handbook</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <ChevronDown className="w-4 h-4 text-brand-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-ink-900">Welcome to Our Company</p>
                      <p className="text-sm text-ink-500">Introduction and mission statement</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ChevronDown className="w-4 h-4 text-brand-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-ink-900">Our Culture & Values</p>
                      <p className="text-sm text-ink-500">What we stand for and how we work</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ChevronDown className="w-4 h-4 text-brand-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-ink-900">Employment Policies</p>
                      <p className="text-sm text-ink-500">Guidelines and expectations</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ChevronDown className="w-4 h-4 text-brand-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-ink-900">Benefits & Compensation</p>
                      <p className="text-sm text-ink-500">What you get as part of our team</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ChevronDown className="w-4 h-4 text-brand-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-ink-900">Professional Development</p>
                      <p className="text-sm text-ink-500">Growing your skills and career</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logos Bar */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-ink-100 bg-ink-50/30">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm font-medium text-ink-600 mb-8">Trusted by teams at</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {['TechVenture Co', 'Design Studio', 'Growth Labs', 'Future Systems', 'Innovation Hub', 'Velocity Inc'].map(
              (company, index) => (
                <div key={index} className="text-center">
                  <p className="text-ink-400 font-medium text-sm">{company}</p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">How It Works</h2>
            <p className="section-subtitle">Three simple steps to your perfect handbook</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {howItWorks.map((step) => {
              const IconComponent = step.icon;
              return (
                <motion.div key={step.number} variants={fadeInUp} className="relative">
                  {/* Connector Line */}
                  {step.number < 3 && (
                    <div className="hidden md:block absolute top-12 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-brand-300 to-transparent" />
                  )}

                  <div className="card p-8 text-center">
                    {/* Number Circle */}
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-100 text-brand-600 font-bold text-xl mb-6">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <IconComponent className="w-8 h-8 text-brand-600 mx-auto mb-4" />

                    <h3 className="font-bold text-lg text-ink-900 mb-2">{step.title}</h3>
                    <p className="text-ink-600 text-sm">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-ink-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">Powerful Features</h2>
            <p className="section-subtitle">Everything you need to create an outstanding handbook</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div key={index} variants={fadeInUp} className="card-hover card p-8">
                  <IconComponent className="w-8 h-8 text-brand-600 mb-4" />
                  <h3 className="font-bold text-lg text-ink-900 mb-2">{feature.title}</h3>
                  <p className="text-ink-600 text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title mb-4">Simple, Transparent Pricing</h2>
            <p className="section-subtitle">One price. Everything included. No surprises.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card bg-gradient-to-br from-brand-50 to-blue-50 p-12 border border-brand-200"
          >
            <div className="text-center mb-10">
              <div className="text-6xl font-bold text-ink-950 mb-2">
                $39<span className="text-2xl text-ink-600 font-normal">/one-time</span>
              </div>
              <p className="text-ink-600">Everything you need to build your handbook</p>
            </div>

            <div className="space-y-4 mb-10 pb-10 border-b border-brand-200">
              {[
                'AI-powered content generation',
                '14 customizable handbook sections',
                'Full brand customization',
                'Export to PDF, Word, Google Docs, or Notion',
                'Legal compliance guidance',
                'Unlimited revisions',
                '30-day money-back guarantee',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-ink-700">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="/builder"
              className="btn-primary w-full text-center text-lg py-4 mb-6 block"
            >
              Build Your Handbook Now <ArrowRight className="w-5 h-5 inline" />
            </a>

            <p className="text-center text-sm text-ink-500">
              💳 No subscription. No hidden fees. Cancel anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Handbook Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-ink-50/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">See What You'll Create</h2>
            <p className="section-subtitle">A professional handbook that represents your company</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="card bg-white p-12 shadow-lg border border-ink-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Left Column - Content Preview */}
                <div>
                  <h3 className="font-bold text-2xl text-ink-950 mb-8">Your Handbook Includes:</h3>
                  <ul className="space-y-4">
                    {[
                      'Welcome & Company Overview',
                      'Mission, Vision & Values',
                      'Organizational Structure',
                      'Code of Conduct',
                      'Benefits & Compensation',
                      'Time Off Policies',
                      'Remote Work Guidelines',
                      'Professional Development',
                      'Performance Management',
                      'Health & Safety',
                      'Diversity & Inclusion',
                      'Communication Standards',
                      'Equipment & Resources',
                      'Emergency Procedures',
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
                        <span className="text-ink-700">{item}</span>
                      </div>
                    ))}
                  </ul>
                </div>

                {/* Right Column - Visual Preview */}
                <div>
                  <div className="bg-gradient-to-br from-brand-50 to-blue-50 rounded-lg p-8 border border-brand-200">
                    <div className="space-y-6">
                      <div className="h-3 w-3/4 bg-brand-300 rounded"></div>
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-brand-100 rounded"></div>
                        <div className="h-2 w-5/6 bg-brand-100 rounded"></div>
                      </div>
                      <div className="h-24 bg-brand-100 rounded"></div>
                      <div className="space-y-2">
                        <div className="h-2 w-full bg-brand-100 rounded"></div>
                        <div className="h-2 w-4/5 bg-brand-100 rounded"></div>
                        <div className="h-2 w-5/6 bg-brand-100 rounded"></div>
                      </div>
                      <div className="flex gap-2">
                        <div className="h-2 flex-1 bg-emerald-200 rounded"></div>
                        <div className="h-2 flex-1 bg-brand-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">Loved by HR Teams</h2>
            <p className="section-subtitle">See what others are saying about HandbookForge</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={fadeInUp} className="card-hover card p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400">
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="text-ink-700 mb-6 italic text-sm leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <p className="font-semibold text-ink-900">{testimonial.name}</p>
                  <p className="text-sm text-ink-600">{testimonial.title}</p>
                  <p className="text-sm text-brand-600 font-medium">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-ink-50/30">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know about HandbookForge</p>
          </motion.div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="card hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-ink-900">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-600 transition-transform duration-300 ${
                      openFAQ === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>

                {openFAQ === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-ink-600 text-sm leading-relaxed border-t border-ink-100 pt-6">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-50 via-blue-50 to-violet-50 opacity-50" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-ink-950 mb-4">Ready to build your handbook?</h2>
            <p className="text-xl text-ink-600 mb-8">
              Join thousands of HR teams creating handbooks with HandbookForge
            </p>
            <a href="/builder" className="btn-primary text-lg px-8 py-4">
              Start Building Now — $39 <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-100 bg-ink-50/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-6 md:mb-0">
              <Book className="w-5 h-5 text-brand-600" />
              <span className="font-bold gradient-text">HandbookForge</span>
            </div>

            <div className="flex gap-8 text-sm text-ink-600">
              <a href="#" className="hover:text-ink-900 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-ink-900 transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-ink-900 transition-colors">
                Contact
              </a>
            </div>

            <p className="text-sm text-ink-600 mt-6 md:mt-0">
              © 2024 HandbookForge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
