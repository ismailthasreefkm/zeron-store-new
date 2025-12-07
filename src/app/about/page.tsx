import Link from "next/link";
import { Icon } from "@/lib/icons";

export default function AboutPage() {
  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "100%", label: "Authentic Licenses" },
    { number: "24/7", label: "Customer Support" },
    { number: "15 Min", label: "Average Delivery" }
  ];

  const features = [
    {
      icon: "check" as const,
      title: "Genuine Licenses",
      description: "All licenses are 100% authentic and directly from authorized resellers"
    },
    {
      icon: "clock" as const,
      title: "Instant Delivery",
      description: "Receive your license key via email within 15 minutes of purchase"
    },
    {
      icon: "lock" as const,
      title: "Secure Transactions",
      description: "Industry-standard encryption protects all your payment information"
    },
    {
      icon: "star" as const,
      title: "Lifetime Activation",
      description: "Use your license indefinitely on your device without expiration"
    },
    {
      icon: "dollar" as const,
      title: "Best Prices",
      description: "Competitive pricing with regular discounts and seasonal offers"
    },
    {
      icon: "phone" as const,
      title: "Expert Support",
      description: "Dedicated support team ready to help you 24/7 via chat, email, or phone"
    }
  ];

  const testimonials = [
    {
      name: "John Anderson",
      role: "Business Owner",
      text: "Bought 20 licenses for my company. The entire process was seamless and all licenses worked perfectly!",
      rating: 5
    },
    {
      name: "Sarah Mitchell",
      role: "Student",
      text: "Got my Windows license in 10 minutes! Super fast and the price was unbeatable. Highly recommend!",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Freelancer",
      text: "Customer service was incredibly helpful when I had questions. They answered within minutes. Great experience!",
      rating: 5
    },
    {
      name: "Emma Wilson",
      role: "Designer",
      text: "Best place to get Adobe Creative Cloud. Prices beat everywhere else and instant delivery is amazing.",
      rating: 5
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-[#012533] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6 inline-block">
            <span className="bg-[#1fea75] bg-opacity-20 text-[#1fea75] px-4 py-2 rounded-full text-sm font-semibold">
              Trusted by 50,000+ Customers Worldwide
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About LicenseStore</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Your trusted partner for genuine software licenses at the best prices. Delivering authenticity, speed, and reliability since day one.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#1fea75] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#012533] mb-6">Our Mission</h2>
              <p className="text-gray-600 text-lg mb-4">
                We believe everyone deserves access to genuine, affordable software. Our mission is to make it easy for individuals and businesses to get the tools they need without breaking the bank.
              </p>
              <p className="text-gray-600 text-lg mb-4">
                Every license we sell is 100% authentic, verified, and comes with full manufacturer support. We've built our reputation on honesty, fast delivery, and exceptional customer service.
              </p>
              <p className="text-gray-600 text-lg">
                Whether you're a student, freelancer, or running a business, LicenseStore is your one-stop solution for all your software licensing needs.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#1fea75] to-[#012533] rounded-2xl p-8">
              <div className="aspect-video bg-[#012533] bg-opacity-20 rounded-xl flex items-center justify-center">
                <Icon name="box" className="text-[#1fea75] text-6xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#012533] mb-12">Why Choose LicenseStore?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition border border-gray-200">
                <div className="text-4xl text-[#1fea75] mb-4">
                  <Icon name={feature.icon} />
                </div>
                <h3 className="text-xl font-bold text-[#012533] mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-[#f8f9fa]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#012533] mb-12">Our Certifications & Partnerships</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl text-center shadow-sm border border-gray-200">
              <div className="text-4xl text-[#1fea75] mb-4">
                <Icon name="lock" />
              </div>
              <h3 className="font-bold text-[#012533] mb-2">SSL Certified</h3>
              <p className="text-gray-600 text-sm">Industry-standard encryption for secure transactions</p>
            </div>
            <div className="bg-white p-8 rounded-xl text-center shadow-sm border border-gray-200">
              <div className="text-4xl text-[#1fea75] mb-4">
                <Icon name="check" />
              </div>
              <h3 className="font-bold text-[#012533] mb-2">Microsoft Partner</h3>
              <p className="text-gray-600 text-sm">Authorized reseller of genuine Microsoft products</p>
            </div>
            <div className="bg-white p-8 rounded-xl text-center shadow-sm border border-gray-200">
              <div className="text-4xl text-[#1fea75] mb-4">
                <Icon name="star" />
              </div>
              <h3 className="font-bold text-[#012533] mb-2">TrustScore 4.9/5</h3>
              <p className="text-gray-600 text-sm">Rated by 50,000+ verified customers</p>
            </div>
            <div className="bg-white p-8 rounded-xl text-center shadow-sm border border-gray-200">
              <div className="text-4xl text-[#1fea75] mb-4">
                <Icon name="checkCircle" />
              </div>
              <h3 className="font-bold text-[#012533] mb-2">Money-Back Guarantee</h3>
              <p className="text-gray-600 text-sm">30-day money-back guarantee on all purchases</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#012533] mb-12">What Our Customers Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-[#012533]">{testimonial.name}</h3>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-lg">★</span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-[#f8f9fa]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#012533] mb-12">Our Leadership Team</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "John Smith", role: "CEO & Founder", bio: "15+ years in software licensing industry" },
              { name: "Sarah Johnson", role: "Head of Operations", bio: "Expert in supply chain and quality assurance" },
              { name: "Michael Chen", role: "Customer Success Lead", bio: "Committed to 24/7 world-class support" }
            ].map((member, index) => (
              <div key={index} className="bg-white p-8 rounded-xl text-center shadow-md border border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-br from-[#1fea75] to-[#012533] rounded-full mx-auto mb-4 flex items-center justify-center text-4xl text-white">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-bold text-[#012533] mb-1">{member.name}</h3>
                <p className="text-[#1fea75] font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#012533] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust LicenseStore for their software needs. Get your license in minutes!
          </p>
          <Link 
            href="/products" 
            className="inline-block bg-[#1fea75] text-[#012533] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#18c860] transition"
          >
            Browse All Products
          </Link>
        </div>
      </section>
    </div>
  );
}