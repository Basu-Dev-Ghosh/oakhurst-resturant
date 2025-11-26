'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useForm } from 'react-hook-form';
import Navigation from '@/app/components/layout/Navigation';
import Footer from '@/app/components/layout/Footer';
import Container from '@/app/components/ui/Container';
import Section from '@/app/components/ui/Section';
import Card from '@/app/components/ui/Card';
import FloatingParticles from '@/app/components/effects/FloatingParticles';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-70, 70]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    setSubmitSuccess(true);
    setIsSubmitting(false);
    reset();
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const hours = [
    { day: 'Monday - Thursday', lunch: 'Closed', dinner: '4:00 PM - 8:00 PM' },
    { day: 'Friday - Saturday', lunch: '11:00 AM - 2:00 PM', dinner: '4:00 PM - 9:00 PM' },
    { day: 'Sunday', lunch: '11:00 AM - 2:00 PM', dinner: '4:00 PM - 8:00 PM' },
  ];

  return (
    <>
      <Navigation />
      <main className="pt-24" ref={heroRef}>
        {/* Hero */}
        <Section background="dark" padding="md" className="relative overflow-hidden">
          {/* Atmospheric background orbs */}
          <motion.div
            className="absolute top-10 right-1/3 w-[550px] h-[550px] rounded-full blur-3xl opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, rgba(255, 107, 157, 0.3) 40%, transparent 70%)',
              y: y1,
            }}
          />
          <motion.div
            className="absolute bottom-10 left-1/3 w-[550px] h-[550px] rounded-full blur-3xl opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, rgba(199, 125, 255, 0.3) 40%, transparent 70%)',
              y: y2,
            }}
          />

          {/* Atmospheric ambient lighting */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(circle at 40% 30%, rgba(255, 107, 157, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 60% 70%, rgba(199, 125, 255, 0.08) 0%, transparent 50%)
              `,
            }}
          />

          <FloatingParticles />

          <Container>
            <motion.div
              className="text-center relative z-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                className="inline-block px-8 py-3 rounded-full backdrop-blur-xl border-2 mb-8"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.3)',
                  color: '#FF6B9D',
                }}
              >
                <span className="font-black text-xl tracking-wider uppercase">Get In Touch</span>
              </motion.span>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                Contact{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Us
                </span>
              </h1>
              <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
                Have questions, planning an event, or want to make a reservation? We&apos;d love to hear from you!
              </p>
            </motion.div>
          </Container>
        </Section>

        {/* Contact Form & Info */}
        <Section background="gradient" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, transparent 70%)',
            }}
          />
          <Container>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card elevated>
                  <div className="p-8">
                    <h2 className="font-heading text-3xl font-bold text-white mb-6">
                      Send Us a{' '}
                      <span
                        style={{
                          background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        Message
                      </span>
                    </h2>

                    {submitSuccess && (
                      <motion.div
                        className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        Thank you! We&apos;ll get back to you soon.
                      </motion.div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      {/* Name */}
                      <div>
                        <label className="block text-white font-medium mb-2">
                          Name *
                        </label>
                        <input
                          {...register('name', { required: 'Name is required' })}
                          className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors text-white backdrop-blur-xl"
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderColor: errors.name ? '#ef4444' : 'rgba(255, 107, 157, 0.3)',
                          }}
                          onFocus={(e) => !errors.name && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.6)')}
                          onBlur={(e) => !errors.name && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.3)')}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-white font-medium mb-2">
                          Email *
                        </label>
                        <input
                          {...register('email', {
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address',
                            },
                          })}
                          type="email"
                          className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors text-white backdrop-blur-xl"
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderColor: errors.email ? '#ef4444' : 'rgba(255, 107, 157, 0.3)',
                          }}
                          onFocus={(e) => !errors.email && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.6)')}
                          onBlur={(e) => !errors.email && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.3)')}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-white font-medium mb-2">
                          Phone
                        </label>
                        <input
                          {...register('phone')}
                          type="tel"
                          className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors text-white backdrop-blur-xl"
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderColor: 'rgba(255, 107, 157, 0.3)',
                          }}
                          onFocus={(e) => e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.6)'}
                          onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.3)'}
                          placeholder="(555) 123-4567"
                        />
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="block text-white font-medium mb-2">
                          Subject *
                        </label>
                        <select
                          {...register('subject', { required: 'Please select a subject' })}
                          className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors text-white backdrop-blur-xl"
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderColor: errors.subject ? '#ef4444' : 'rgba(255, 107, 157, 0.3)',
                          }}
                          onFocus={(e) => !errors.subject && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.6)')}
                          onBlur={(e) => !errors.subject && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.3)')}
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="reservation">Reservation</option>
                          <option value="private-event">Private Event</option>
                          <option value="catering">Catering</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.subject && (
                          <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-white font-medium mb-2">
                          Message *
                        </label>
                        <textarea
                          {...register('message', { required: 'Message is required' })}
                          rows={5}
                          className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors resize-none text-white backdrop-blur-xl"
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderColor: errors.message ? '#ef4444' : 'rgba(255, 107, 157, 0.3)',
                          }}
                          onFocus={(e) => !errors.message && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.6)')}
                          onBlur={(e) => !errors.message && (e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.3)')}
                          placeholder="Tell us how we can help..."
                        />
                        {errors.message && (
                          <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
                        )}
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full text-white px-8 py-4 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        style={{
                          background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                        }}
                        whileHover={{
                          scale: 1.02,
                          boxShadow: '0 20px 40px rgba(255, 107, 157, 0.4)'
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </motion.button>
                    </form>
                  </div>
                </Card>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                {/* Quick Contact */}
                <Card elevated>
                  <div className="p-8">
                    <h3 className="font-heading text-2xl font-bold text-white mb-6">
                      Quick Contact
                    </h3>
                    <div className="space-y-4">
                      <motion.a
                        href="tel:5596412477"
                        className="flex items-center gap-4 group"
                        whileHover={{ x: 5 }}
                      >
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center transition-all"
                          style={{
                            background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          }}
                        >
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold text-white">Phone</p>
                          <p className="text-white/70">(559) 641-2477</p>
                        </div>
                      </motion.a>

                      <motion.a
                        href="mailto:info@oakhurstgrillandwhiskey41.com"
                        className="flex items-center gap-4 group"
                        whileHover={{ x: 5 }}
                      >
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center transition-all"
                          style={{
                            background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          }}
                        >
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold text-white">Email</p>
                          <p className="text-white/70 text-sm">info@oakhurstgrillandwhiskey41.com</p>
                        </div>
                      </motion.a>

                      <motion.a
                        href="https://maps.google.com/?q=40530+Highway+41,+Oakhurst,+CA+93644"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 group"
                        whileHover={{ x: 5 }}
                      >
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center transition-all"
                          style={{
                            background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          }}
                        >
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold text-white">Address</p>
                          <p className="text-white/70">
                            40530 Highway 41<br />Oakhurst, CA 93644
                          </p>
                        </div>
                      </motion.a>
                    </div>
                  </div>
                </Card>

                {/* Hours */}
                <Card elevated>
                  <div className="p-8">
                    <h3 className="font-heading text-2xl font-bold text-white mb-6">
                      Hours of Operation
                    </h3>
                    <div className="space-y-4">
                      {hours.map((schedule, idx) => (
                        <div key={idx} className="border-b pb-4 last:border-0 last:pb-0"
                          style={{
                            borderColor: 'rgba(255, 107, 157, 0.2)'
                          }}
                        >
                          <p className="font-semibold text-white mb-2">{schedule.day}</p>
                          <div className="space-y-1 text-sm text-white/70">
                            <p><span className="font-medium">Lunch:</span> {schedule.lunch}</p>
                            <p><span className="font-medium">Dinner:</span> {schedule.dinner}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Map */}
                <Card elevated>
                  <div className="aspect-video flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(199, 125, 255, 0.1) 100%)'
                    }}
                  >
                    <a
                      href="https://maps.google.com/?q=40530+Highway+41,+Oakhurst,+CA+93644"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center p-8 group"
                    >
                      <svg className="w-16 h-16 mx-auto mb-4 transition-transform group-hover:scale-110"
                        fill="none"
                        stroke="url(#gradient)"
                        viewBox="0 0 24 24"
                      >
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FF6B9D" />
                            <stop offset="100%" stopColor="#C77DFF" />
                          </linearGradient>
                        </defs>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      <span className="font-semibold transition-colors"
                        style={{
                          background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        Open in Google Maps
                      </span>
                    </a>
                  </div>
                </Card>
              </motion.div>
            </div>
          </Container>
        </Section>

        {/* FAQ Section */}
        <Section background="dark" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
            }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, transparent 70%)',
            }}
          />

          <Container size="narrow">
            <motion.div
              className="text-center mb-12 relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl font-bold text-white mb-4">
                Frequently Asked{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Questions
                </span>
              </h2>
            </motion.div>

            <div className="space-y-6 relative z-10">
              {[
                {
                  q: 'Do you take reservations?',
                  a: 'We operate on a walk-in basis. Wait times are usually around 20 minutes for tables of 2. For large parties, please call ahead.',
                },
                {
                  q: 'Do you offer takeout or curbside pickup?',
                  a: 'Yes! We offer both takeout and curbside pickup. Call (559) 641-2477 to place your order.',
                },
                {
                  q: 'Is there outdoor seating?',
                  a: 'Yes, we have both indoor and outdoor seating options available.',
                },
                {
                  q: 'Can you accommodate dietary restrictions?',
                  a: 'Absolutely! We offer vegetarian, vegan, pescatarian, and gluten-free options. Please inform your server of any allergies or dietary needs.',
                },
              ].map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card elevated>
                    <div className="p-6">
                      <h3 className="font-heading text-xl font-bold text-white mb-3">
                        {faq.q}
                      </h3>
                      <p className="text-white/70 leading-relaxed">{faq.a}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
