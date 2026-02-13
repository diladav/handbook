'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Zap, Heart, Target, Lightbulb, DollarSign, Clock } from 'lucide-react';
import Link from 'next/link';

export default function ExamplePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sections = [
    { id: 'welcome', label: 'Welcome from the CEO' },
    { id: 'mission', label: 'Our Mission, Vision & Values' },
    { id: 'employment', label: 'Employment Policies' },
    { id: 'conduct', label: 'Code of Conduct' },
    { id: 'compensation', label: 'Compensation & Benefits' },
    { id: 'timeoff', label: 'Time Off & Leave' },
    { id: 'work', label: 'Work Arrangements' },
    { id: 'diversity', label: 'Anti-Harassment & DEI' },
    { id: 'acknowledgment', label: 'Acknowledgment' },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-50 to-white">
      {/* Top Navigation Bar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-40 border-b border-ink-200 bg-white/95 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 text-ink-700 hover:text-ink-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to HandbookForge</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1">
              <span className="w-2 h-2 bg-brand-600 rounded-full"></span>
              <span className="text-xs font-semibold text-brand-700">Sample Handbook</span>
            </span>
            <Link href="/builder" className="btn-brand text-xs">
              Build Yours — $39
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex justify-center px-6 py-12">
        <div className="w-full max-w-4xl">
          {/* Document Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-ink-200 bg-white shadow-xl shadow-ink-900/5 overflow-hidden"
          >
            {/* Cover Page */}
            <div className="relative h-[500px] flex flex-col items-center justify-center bg-gradient-to-br from-brand-600 via-brand-500 to-accent-violet px-8 text-center text-white overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full -ml-36 -mb-36"></div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10"
              >
                <h1 className="text-5xl font-bold tracking-tight mb-4">Horizon Labs</h1>
                <p className="text-xl text-white/90 mb-8">Employee Handbook</p>
                <p className="text-sm text-white/70">Your guide to working at Horizon Labs</p>
                <p className="text-xs text-white/60 mt-8">Last updated: January 2026</p>
              </motion.div>
            </div>

            {/* Content Pages */}
            <div className="px-8 py-12">
              {/* Table of Contents */}
              <motion.section {...fadeInUp} className="mb-16 pb-12 border-b border-ink-200">
                <h2 className="section-title mb-8">Table of Contents</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sections.map((section, index) => (
                    <motion.button
                      key={section.id}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => scrollToSection(section.id)}
                      className="text-left p-3 rounded-lg hover:bg-ink-50 transition-colors text-ink-600 hover:text-brand-600 cursor-pointer"
                    >
                      <span className="text-sm font-medium">{section.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.section>

              {/* Welcome from the CEO */}
              <motion.section {...fadeInUp} id="welcome" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-6">Welcome from the CEO</h2>
                <div className="space-y-4 text-ink-600 leading-relaxed">
                  <p>
                    Dear Horizon Labs Team,
                  </p>
                  <p>
                    Welcome! Whether you're joining us on day one or celebrating an anniversary, we're thrilled to have you as part of the Horizon Labs family. This handbook is our way of introducing you to our culture, values, and the practices that guide us every single day.
                  </p>
                  <p>
                    When we founded Horizon Labs five years ago, we had a bold vision: to make developer tools accessible to every team, everywhere. Today, with 85 talented people across engineering, design, product, and operations, we're making that vision a reality. Our customers range from solo developers to Fortune 500 companies, and each day we get to work on problems that matter.
                  </p>
                  <p>
                    But we couldn't do any of this without you. Your creativity, your perspective, and your commitment to excellence are what drive us forward. This handbook outlines the policies, benefits, and cultural pillars that shape how we work together. More importantly, it reflects our belief that a great workplace is built on transparency, respect, and shared purpose.
                  </p>
                  <p>
                    As you read through these pages, remember that this is a living document. Your feedback, ideas, and suggestions are always welcome. If you ever have questions about something in this handbook, please reach out to our People team—we're here to support you.
                  </p>
                  <p>
                    Here's to building something great together.
                  </p>
                  <p className="font-semibold">
                    Jamie Chen<br />
                    CEO & Co-Founder<br />
                    Horizon Labs
                  </p>
                </div>
              </motion.section>

              {/* Mission, Vision & Values */}
              <motion.section {...fadeInUp} id="mission" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-8">Our Mission, Vision & Values</h2>

                <div className="mb-8 p-6 bg-gradient-to-r from-brand-50 to-accent-violet/5 rounded-xl border border-brand-200">
                  <h3 className="text-lg font-semibold text-ink-900 mb-2">Our Mission</h3>
                  <p className="text-ink-700">Making developer tools accessible to every team, everywhere.</p>
                </div>

                <div className="mb-8 p-6 bg-gradient-to-r from-accent-violet/5 to-brand-50 rounded-xl border border-accent-violet/20">
                  <h3 className="text-lg font-semibold text-ink-900 mb-2">Our Vision</h3>
                  <p className="text-ink-700">A world where engineering teams of any size have access to world-class tools that accelerate their work and amplify their impact.</p>
                </div>

                <h3 className="text-lg font-semibold text-ink-900 mb-6">Our Core Values</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: Heart,
                      title: 'Ship with Empathy',
                      desc: 'We build for humans. Everything we create is thoughtfully designed with our users—and each other—in mind. Empathy guides our decisions, from product features to how we treat teammates.',
                    },
                    {
                      icon: Target,
                      title: 'Default to Transparency',
                      desc: 'We believe in open communication and radical transparency. We share information freely, admit our mistakes openly, and trust our team with the full picture.',
                    },
                    {
                      icon: Zap,
                      title: 'Disagree and Commit',
                      desc: 'We welcome diverse perspectives and healthy debate. Once a decision is made, we commit fully—no second-guessing or undermining. Strong opinions, lightly held.',
                    },
                    {
                      icon: Lightbulb,
                      title: 'Celebrate the Craft',
                      desc: 'We take pride in our work. Whether it\'s clean code, thoughtful design, or meticulous documentation, we believe that doing things well matters. Excellence is a habit.',
                    },
                  ].map((value, index) => {
                    const Icon = value.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-lg bg-ink-50 border border-ink-100"
                      >
                        <div className="flex gap-3">
                          <Icon className="w-5 h-5 text-brand-600 flex-shrink-0 mt-1" />
                          <div>
                            <h4 className="font-semibold text-ink-900 mb-1">{value.title}</h4>
                            <p className="text-sm text-ink-600">{value.desc}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>

              {/* Employment Policies */}
              <motion.section {...fadeInUp} id="employment" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-6">Employment Policies</h2>
                <div className="space-y-6 text-ink-600 leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">At-Will Employment</h3>
                    <p>Employment with Horizon Labs is on an at-will basis, meaning that either the company or the employee can terminate the employment relationship at any time, for any lawful reason, with or without cause, and with or without advance notice. Nothing in this handbook changes the at-will nature of employment.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Equal Opportunity Employer</h3>
                    <p>Horizon Labs is committed to creating a diverse and inclusive workplace. We provide equal employment opportunities to all employees and applicants regardless of race, color, religion, sex, national origin, age, disability, sexual orientation, gender identity, or any other characteristic protected by law. We actively work to ensure that all our team members feel valued, respected, and empowered to bring their authentic selves to work.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Employment Classifications</h3>
                    <ul className="space-y-2 ml-4">
                      <li><strong>Full-Time Employees:</strong> Work a minimum of 40 hours per week and are eligible for all company benefits.</li>
                      <li><strong>Part-Time Employees:</strong> Work fewer than 40 hours per week and may be eligible for certain benefits on a pro-rata basis.</li>
                      <li><strong>Contractors:</strong> Independent contractors are engaged on a project basis and follow separate terms of engagement as outlined in their contracts.</li>
                    </ul>
                  </div>
                </div>
              </motion.section>

              {/* Code of Conduct */}
              <motion.section {...fadeInUp} id="conduct" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-6">Code of Conduct</h2>
                <div className="space-y-6 text-ink-600 leading-relaxed">
                  <p>
                    At Horizon Labs, we expect all team members to conduct themselves professionally and ethically. Our code of conduct guides how we interact with colleagues, customers, partners, and the broader community.
                  </p>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Professional Behavior</h3>
                    <p>
                      We maintain a respectful, professional environment where everyone is treated with dignity. This means communicating respectfully, being punctual, meeting deadlines, and taking ownership of your work. We believe that professionalism and friendliness aren't mutually exclusive—we're professional and personable.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Conflict of Interest</h3>
                    <p>
                      Team members should disclose any conflicts of interest to their manager. This includes external business interests, family relationships with other employees, or financial interests that could impact your work at Horizon Labs. We evaluate conflicts on a case-by-case basis to ensure fair and ethical decision-making.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Confidentiality</h3>
                    <p>
                      Our products, business plans, customer information, and internal discussions are confidential. Protect this information both during and after your employment. We trust you to use good judgment about what's appropriate to share outside the company. When in doubt, ask a manager.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Compensation & Benefits */}
              <motion.section {...fadeInUp} id="compensation" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-6">Compensation & Benefits</h2>
                <div className="space-y-6 text-ink-600 leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Competitive Salary</h3>
                    <p>
                      We benchmark our salaries against market rates in our industry and location to ensure we offer competitive compensation. Salaries are reviewed annually, and merit increases are awarded based on performance, skills development, and market conditions. We believe in paying people fairly for their contributions.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Equity</h3>
                    <p>
                      Full-time employees receive equity grants that vest over four years with a one-year cliff. We believe our team should benefit from the company's success. Equity documents are provided separately and reviewed with the People team during onboarding.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Health, Dental & Vision Insurance</h3>
                    <p>
                      We offer comprehensive health, dental, and vision coverage to all full-time employees. The company covers 80% of premiums for employee coverage and 50% for dependents. Coverage begins on day one of employment.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">401(k) Retirement Plan</h3>
                    <p>
                      All full-time employees are eligible to participate in our 401(k) plan. The company matches 100% of employee contributions up to 3% of salary. This match vests immediately, and you can start contributing as soon as you're eligible.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Professional Development</h3>
                    <p>
                      We invest in your growth. Each employee receives $2,000 annually for professional development—conferences, courses, certifications, or learning materials. We encourage you to take advantage of this benefit.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Time Off & Leave */}
              <motion.section {...fadeInUp} id="timeoff" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-6">Time Off & Leave</h2>
                <div className="space-y-6 text-ink-600 leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Flexible Paid Time Off (PTO)</h3>
                    <p>
                      We trust our team to manage their time off thoughtfully. There's no set limit on PTO; we encourage a minimum of 15 days per year to ensure you rest and recharge. Time off should be coordinated with your team to ensure smooth operations. Let your manager know your plans in advance when possible.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Sick Leave</h3>
                    <p>
                      If you're ill or need to care for a family member, please let your manager know as soon as possible. Sick days are separate from PTO and should not be counted against your time-off balance. We want you to take care of yourself and your family.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Parental Leave</h3>
                    <p>
                      We offer 16 weeks of paid parental leave for primary caregivers and 8 weeks for non-primary caregivers, available for biological, adoptive, or foster children. This benefit is available to all parents, regardless of family structure. Benefits are maintained during your leave, and your job (or a substantially equivalent role) will be available upon return.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Bereavement Leave</h3>
                    <p>
                      We provide up to 5 days of paid bereavement leave upon the death of an immediate family member. Additional time may be approved on a case-by-case basis. Our People team is here to support you during difficult times.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Jury Duty & Court Appearances</h3>
                    <p>
                      We encourage civic participation. If you're called for jury duty or subpoenaed to testify, you'll be paid your regular salary. Let your manager know about your court dates, and we'll work to accommodate your schedule.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Work Arrangements */}
              <motion.section {...fadeInUp} id="work" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-6">Work Arrangements</h2>
                <div className="space-y-6 text-ink-600 leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Hybrid Work Model</h3>
                    <p>
                      We operate a hybrid work model: three days in the office, two days remote. This gives us the best of both worlds—time for collaboration and deep focus. Most teams work Monday, Tuesday, and Wednesday in-office, with flexibility for Friday in-person events. We trust you to communicate with your team about what works best.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Core Hours</h3>
                    <p>
                      Core hours are 10:00 AM to 3:00 PM. Everyone should be available for synchronous work during this window. How you structure your work before 10 AM or after 3 PM is flexible, as long as you're meeting your commitments.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Remote Setup & Equipment</h3>
                    <p>
                      We provide a $1,500 home office stipend to help you create a comfortable remote workspace. This covers a desk, chair, monitor, keyboard, or other ergonomic equipment. You'll also receive a company laptop, and IT support is available to help you set up your home office.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Office Location</h3>
                    <p>
                      Our main office is located at 1201 West Tech Boulevard in Austin, Texas. The office includes collaborative spaces, quiet focus areas, a kitchen, and a wellness room. You'll receive parking details and office access instructions during onboarding.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Anti-Harassment & DEI */}
              <motion.section {...fadeInUp} id="diversity" className="mb-16 pb-12 border-b border-ink-200 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-6">Anti-Harassment & Diversity, Equity & Inclusion</h2>
                <div className="space-y-6 text-ink-600 leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Zero-Tolerance Harassment Policy</h3>
                    <p>
                      Horizon Labs maintains a strict zero-tolerance policy for harassment, discrimination, or any form of unwelcome conduct based on protected characteristics. This includes sexual harassment, racial discrimination, religious intolerance, and any behavior that creates a hostile or intimidating environment.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Reporting Procedures</h3>
                    <p>
                      If you experience or witness harassment or discrimination, please report it immediately to your manager, our People team, or through our confidential ethics hotline. We take all reports seriously and investigate promptly and confidentially. Retaliation against anyone who reports harassment in good faith is strictly prohibited.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Our Commitment to Diversity & Inclusion</h3>
                    <p>
                      We believe that diverse perspectives make us stronger and more innovative. We're committed to actively building a diverse workforce and creating an inclusive culture where everyone feels they belong. This includes recruiting from underrepresented communities, supporting employee resource groups, and regularly reviewing our practices for bias.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900 mb-2">Reasonable Accommodations</h3>
                    <p>
                      We provide reasonable accommodations to employees with disabilities. If you need an accommodation to perform your job, please reach out to our People team. We'll work with you to find solutions that allow you to be successful.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Acknowledgment */}
              <motion.section {...fadeInUp} id="acknowledgment" className="mb-16 scroll-mt-24">
                <h2 className="section-title border-l-4 border-brand-500 pl-6 mb-8">Handbook Acknowledgment</h2>
                <div className="p-6 bg-ink-50 rounded-xl border border-ink-200">
                  <p className="text-ink-700 mb-6">
                    By signing below, you acknowledge that you have received and reviewed the Horizon Labs Employee Handbook. You understand the policies, benefits, and expectations outlined in this document. You also acknowledge that this handbook is not a contract of employment and that your employment remains at-will.
                  </p>

                  <div className="grid grid-cols-2 gap-12 mt-12">
                    <div>
                      <div className="h-12 border-b border-ink-900 mb-2"></div>
                      <p className="text-sm font-semibold text-ink-900">Employee Signature</p>
                    </div>
                    <div>
                      <div className="h-12 border-b border-ink-900 mb-2"></div>
                      <p className="text-sm font-semibold text-ink-900">Date</p>
                    </div>
                  </div>
                </div>
              </motion.section>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Action Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: scrolled ? 1 : 0, scale: scrolled ? 1 : 0.8 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-8 right-8 pointer-events-none"
      >
        <Link href="/builder" className="btn-brand pointer-events-auto shadow-lg">
          Build Your Handbook
        </Link>
      </motion.div>

      {/* Bottom CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-24 w-full bg-gradient-to-r from-brand-600 to-accent-violet py-16 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title text-white mb-4">Like what you see?</h2>
          <p className="text-lg text-white/90 mb-8">
            Create a professional, customized employee handbook in minutes with AI-powered content and full control.
          </p>
          <Link href="/builder" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-brand-600 transition-all hover:shadow-lg hover:shadow-white/20">
            Start Building — $39
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
