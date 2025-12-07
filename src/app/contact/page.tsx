"use client";

import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send the form data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const contactMethods = [
    {
      icon: "📞",
      title: "Phone",
      info: "+1 (555) 123-4567",
      subtext: "Available Mon-Fri 9AM-6PM EST"
    },
    {
      icon: "✉️",
      title: "Email",
      info: "support@licensestore.com",
      subtext: "Respond within 24 hours"
    },
    {
      icon: "💬",
      title: "Live Chat",
      info: "Available 24/7",
      subtext: "Instant support for urgent issues"
    },
    {
      icon: "📍",
      title: "Address",
      info: "123 Software Street",
      subtext: "Tech City, TC 12345"
    }
  ];

  const faqs = [
    {
      question: "How long does delivery take?",
      answer: "Most licenses are delivered within 15 minutes of purchase via email. Some premium products may take up to 1 hour."
    },
    {
      question: "Is my payment information secure?",
      answer: "Yes, we use industry-standard SSL encryption and comply with PCI DSS standards. Your data is never stored after purchase."
    },
    {
      question: "Can I return or refund my purchase?",
      answer: "Absolutely! We offer a 30-day money-back guarantee if you're not satisfied with your purchase."
    },
    {
      question: "Do you offer bulk discounts?",
      answer: "Yes! Contact our sales team for special pricing on bulk orders of 10+ licenses."
    },
    {
      question: "What if I don't receive my license key?",
      answer: "Contact our support team immediately with your order number and we'll resend your key or provide a refund."
    },
    {
      question: "Are these licenses legitimate?",
      answer: "100% guaranteed authentic. All our licenses come directly from authorized resellers and Microsoft partners."
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Have questions? Our friendly support team is here to help. Reach out anytime!
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition">
                <div className="text-5xl mb-4">{method.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{method.title}</h3>
                <p className="text-blue-600 font-semibold mb-1">{method.info}</p>
                <p className="text-gray-500 text-sm">{method.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Send us a Message</h2>
              
              {submitted ? (
                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-lg font-medium text-green-800">Message Sent Successfully!</h3>
                      <p className="text-green-700 mt-1">Thank you for contacting us. We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Subject</label>
                    <select 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="billing">Billing Issue</option>
                      <option value="refund">Refund Request</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Message</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition h-32 resize-none"
                      placeholder="Tell us how we can help..."
                      required
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Info Box */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Why Contact Us?</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="text-3xl">🚀</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Fast Response</h3>
                    <p className="text-gray-600">We typically respond within 24 hours, often much faster!</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-3xl">🎯</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Expert Help</h3>
                    <p className="text-gray-600">Our team has years of experience and can solve any issue.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-3xl">💯</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">100% Satisfaction</h3>
                    <p className="text-gray-600">If we can't solve your problem, we'll offer a full refund.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-3xl">🌍</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Global Support</h3>
                    <p className="text-gray-600">Support available in 15+ languages for customers worldwide.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                <p className="text-blue-900 font-semibold mb-2">💡 Did you know?</p>
                <p className="text-blue-800">Over 95% of customer inquiries are resolved on the first contact. Our support team is ready to help!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Frequently Asked Questions</h2>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-white rounded-lg shadow-md group">
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition">
                  <h3 className="text-lg font-bold text-gray-800">{faq.question}</h3>
                  <span className="text-blue-600 text-2xl group-open:rotate-180 transition">▼</span>
                </summary>
                <div className="px-6 pb-6 text-gray-600 border-t border-gray-100">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl text-blue-100 mb-8">Our support team is available 24/7 to assist you</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="mailto:support@licensestore.com" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
              Email Us
            </a>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition">
              Start Live Chat
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}