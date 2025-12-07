"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/lib/icons";

export default function SupportPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Function to play the notification sound
  const playNotificationSound = () => {
    try {
      const audio = new Audio("/sounds/new-notification-3-398649.mp3");
      audio.play().catch(e => console.log("Audio play failed:", e));
    } catch (e) {
      console.log("Sound notification failed:", e);
    }
  };

  // Show popup after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
      playNotificationSound();
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    
    // Simulate form submission
    try {
      // In a real app, you would send this to your backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitSuccess(true);
      
      // Close popup after success
      setTimeout(() => {
        setIsOpen(false);
        setSubmitSuccess(false);
        setFormData({ name: "", email: "", message: "" });
      }, 2000);
    } catch (error) {
      setSubmitError("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Popup Container */}
      <div className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${isMinimized ? 'bottom-4' : 'bottom-4'}`}>
        {/* Minimized View */}
        {isMinimized && (
          <button
            onClick={() => setIsMinimized(false)}
            className="bg-[#1fea75] text-[#012533] rounded-full p-3 shadow-lg hover:bg-[#18c860] transition-all"
            aria-label="Expand support chat"
          >
            <Icon name="envelope" className="h-6 w-6" />
          </button>
        )}

        {/* Full Popup */}
        {!isMinimized && (
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 w-80 md:w-96">
            {/* Header */}
            <div className="bg-[#012533] text-white p-4 rounded-t-xl flex justify-between items-center">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Icon name="phone" />
                Customer Support
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsMinimized(true)}
                  className="text-gray-300 hover:text-white transition"
                  aria-label="Minimize"
                >
                  <Icon name="chevronDown" className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-300 hover:text-white transition"
                  aria-label="Close"
                >
                  <Icon name="times" className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-4">
              {submitSuccess ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="check" className="h-6 w-6 text-green-600" />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Message Sent!</h4>
                  <p className="text-gray-600 text-sm">We'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1fea75] focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1fea75] focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                        How can we help?
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1fea75] focus:border-transparent"
                        required
                      ></textarea>
                    </div>
                    
                    {submitError && (
                      <div className="text-red-600 text-sm bg-red-50 p-2 rounded">
                        {submitError}
                      </div>
                    )}
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#1fea75] text-[#012533] py-2.5 rounded-lg font-bold hover:bg-[#18c860] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Icon name="spinner" className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Icon name="envelope" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-3 rounded-b-xl text-center">
              <p className="text-xs text-gray-500">
                We typically respond within 24 hours
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}