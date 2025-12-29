"use client";

import { useState, FormEvent } from "react";
import FadeIn from "@/components/animations/FadeIn";
import SlideIn from "@/components/animations/SlideIn";
import GlassCard from "@/components/ui/GlassCard";
import {
  Mail,
  MessageSquare,
  Send,
  CheckCircle,
  AlertCircle,
  Phone,
  Calendar,
  Shield,
  Loader,
  ArrowRight,
} from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (formData.name.trim().length > 100) {
      newErrors.name = "Name must be less than 100 characters";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters";
    } else if (formData.subject.trim().length > 200) {
      newErrors.subject = "Subject must be less than 200 characters";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    } else if (formData.message.trim().length > 5000) {
      newErrors.message = "Message must be less than 5000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setErrors({});

      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      setIsSubmitting(false);
      setErrors({ message: "Failed to send message. Please try again." });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors({
        ...errors,
        [name]: undefined,
      });
    }
  };

  const whatsappNumber = "+2349017944320"; // Replace with actual WhatsApp number
  const whatsappMessage = encodeURIComponent(
    "Hello! I'm interested in discussing cybersecurity services."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${whatsappMessage}`;

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-neon-blue-light">Get In</span>{" "}
              <span className="text-neon-green-light">Touch</span>
            </h1>
            <p className="text-xl text-gray-300">
              Let's discuss your security needs and how we can help protect your digital assets
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info */}
          <SlideIn direction="left" delay={0.2}>
            <div className="space-y-6">
              <GlassCard>
                <Mail className="text-neon-blue-light mb-4" size={32} />
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <a
                  href="mailto:contact@ultrance.dev"
                  className="text-gray-400 hover:text-neon-blue-light transition-colors text-sm break-all"
                >
                  contact@ultrance.dev
                </a>
              </GlassCard>

              <GlassCard>
                <MessageSquare className="text-neon-green-light mb-4" size={32} />
                <h3 className="text-lg font-semibold mb-2">WhatsApp</h3>
                <p className="text-gray-400 text-sm mb-3">
                  Quick responses via WhatsApp
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all text-sm"
                >
                  <Phone size={16} />
                  Message on WhatsApp
                </a>
              </GlassCard>

              <GlassCard>
                <Shield className="text-neon-blue-light mb-4" size={32} />
                <h3 className="text-lg font-semibold mb-2">Security</h3>
                <p className="text-gray-400 text-sm">
                  All communications are encrypted and secure. Your data is protected.
                </p>
              </GlassCard>
            </div>
          </SlideIn>

          {/* Contact Form */}
          <SlideIn direction="right" delay={0.3} className="lg:col-span-2">
            <GlassCard>
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="text-neon-green-light mx-auto mb-4" size={48} />
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-gray-400 mb-4">
                    Thank you for your message. I'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-neon-blue-light hover:text-neon-green-light transition-colors text-sm font-medium"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 glass-light rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue-light focus:border-transparent text-white placeholder-gray-500 transition-all ${
                        errors.name ? "ring-2 ring-red-500/50" : ""
                      }`}
                      placeholder="Your full name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <div
                        id="name-error"
                        className="flex items-center gap-2 mt-2 text-red-400 text-sm"
                        role="alert"
                      >
                        <AlertCircle size={16} />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 glass-light rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue-light focus:border-transparent text-white placeholder-gray-500 transition-all ${
                        errors.email ? "ring-2 ring-red-500/50" : ""
                      }`}
                      placeholder="your.email@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <div
                        id="email-error"
                        className="flex items-center gap-2 mt-2 text-red-400 text-sm"
                        role="alert"
                      >
                        <AlertCircle size={16} />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 glass-light rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue-light focus:border-transparent text-white placeholder-gray-500 transition-all ${
                        errors.subject ? "ring-2 ring-red-500/50" : ""
                      }`}
                      placeholder="What's this about?"
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                    />
                    {errors.subject && (
                      <div
                        id="subject-error"
                        className="flex items-center gap-2 mt-2 text-red-400 text-sm"
                        role="alert"
                      >
                        <AlertCircle size={16} />
                        <span>{errors.subject}</span>
                      </div>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`w-full px-4 py-3 glass-light rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue-light focus:border-transparent text-white placeholder-gray-500 resize-none transition-all ${
                        errors.message ? "ring-2 ring-red-500/50" : ""
                      }`}
                      placeholder="Tell me about your security needs..."
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    <div className="flex items-center justify-between mt-1">
                      {errors.message ? (
                        <div
                          id="message-error"
                          className="flex items-center gap-2 text-red-400 text-sm"
                          role="alert"
                        >
                          <AlertCircle size={16} />
                          <span>{errors.message}</span>
                        </div>
                      ) : (
                        <div></div>
                      )}
                      <span
                        className={`text-xs ${
                          formData.message.length > 5000
                            ? "text-red-400"
                            : formData.message.length > 4500
                            ? "text-yellow-400"
                            : "text-gray-500"
                        }`}
                      >
                        {formData.message.length} / 5000
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-neon-blue-light text-dark-primary rounded-lg font-semibold hover:glow-blue transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader className="animate-spin" size={20} />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={20} />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    By submitting this form, you agree to our privacy policy. Your data is secure
                    and encrypted.
                  </p>
                </form>
              )}
            </GlassCard>
          </SlideIn>
        </div>

        {/* Booking Embed Placeholder */}
        <FadeIn delay={0.5}>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              <span className="text-neon-blue-light">Schedule a</span>{" "}
              <span className="text-neon-green-light">Consultation</span>
            </h2>
            <GlassCard>
              <div className="text-center mb-6">
                <Calendar className="mx-auto mb-4 text-neon-blue-light" size={48} />
                <h3 className="text-2xl font-bold mb-2">Book a Meeting</h3>
                <p className="text-gray-400 mb-6">
                  Schedule a consultation to discuss your security needs. Choose a time that works
                  for you.
                </p>
              </div>

              {/* Calendly Booking Link */}
              <div className="relative bg-dark-tertiary rounded-lg border border-white/10 p-12 min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <div className="mb-4">
                    <div className="w-16 h-16 mx-auto mb-4 bg-neon-blue-light/10 rounded-lg flex items-center justify-center">
                      <Calendar className="text-neon-blue-light" size={32} />
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-2 text-gray-300">
                    Book a Cybersecurity Consultation
                  </h4>
                  <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
                    Schedule a consultation to discuss your security needs. Choose a time that works for you.
                  </p>
                  <a
                    href="https://calendly.com/somorinfavour2002/cybersecurity-consultation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-neon-blue-light text-dark-primary rounded-lg font-bold text-lg hover:glow-blue transition-all shadow-lg group"
                  >
                    Open Calendly
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </div>

              {/* Alternative CTA */}
              <div className="mt-6 text-center">
                <p className="text-gray-400 mb-4">Or contact us directly:</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all"
                  >
                    <Phone size={18} />
                    WhatsApp
                  </a>
                  <a
                    href="mailto:contact@ultrance.dev"
                    className="inline-flex items-center gap-2 px-6 py-3 glass border border-neon-blue-light/50 hover:border-neon-blue-light hover:glow-blue text-white rounded-lg font-semibold transition-all"
                  >
                    <Mail size={18} />
                    Email
                  </a>
                </div>
              </div>
            </GlassCard>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}