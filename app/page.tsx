'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Phone, Mail, MapPin, Star, Users, BookOpen, Globe, Award } from 'lucide-react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setStatusMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send');
      setStatus('sent');
      setStatusMsg('Thank you! Your message has been received.');
      setForm({ name: '', email: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setStatusMsg(err.message || 'Something went wrong. Please try again.');
    }
  }

  const slides = [
    {
      title: "Excellence in Education",
      subtitle: "British Degree Programs in Nepal",
      description: "Access world-class education with internationally recognized qualifications",
      color: "from-blue-600 to-blue-800",
    },
    {
      title: "Transform Your Future",
      subtitle: "Innovative Learning Experience",
      description: "Join thousands of students who have advanced their careers with our programs",
      color: "from-blue-700 to-indigo-900",
    },
    {
      title: "Global Standards Locally",
      subtitle: "Affiliated University Education",
      description: "Study under international curriculum with local cultural context",
      color: "from-indigo-600 to-blue-900",
    },
    {
      title: "Industry-Ready Skills",
      subtitle: "Career-Focused Programs",
      description: "Prepare for success with hands-on learning and industry partnerships",
      color: "from-blue-700 to-blue-900",
    },
  ];

  const programs = [
    {
      name: "Computer Systems Engineering",
      code: "BSc (Hons) IT",
      students: "500+",
      description: "Latest technologies and programming paradigms"
    },
    {
      name: "Business Management",
      code: "BA (Hons) BBA",
      students: "400+",
      description: "Prepare for leadership roles in business"
    },
    {
      name: "Hospitality Management",
      code: "BSc (Hons) BHM",
      students: "300+",
      description: "Excellence in hospitality and tourism"
    },
    {
      name: "Cyber Security",
      code: "BSc (Hons) CSDF",
      students: "250+",
      description: "Digital forensics and security expertise"
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "IT Professional",
      content: "The education I received transformed my career. The faculty and facilities are world-class.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Business Executive",
      content: "Outstanding program with practical industry exposure. Highly recommended!",
      rating: 5,
    },
    {
      name: "Amit Patel",
      role: "Cybersecurity Specialist",
      content: "Best investment in my future. The knowledge and skills are invaluable.",
      rating: 5,
    },
  ];

  const features = [
    {
      icon: Globe,
      title: "Global Recognition",
      description: "Degrees recognized internationally and valued by employers worldwide"
    },
    {
      icon: Users,
      title: "Expert Faculty",
      description: "Experienced educators with industry backgrounds and advanced qualifications"
    },
    {
      icon: BookOpen,
      title: "Modern Curriculum",
      description: "Updated course content aligned with latest industry standards"
    },
    {
      icon: Award,
      title: "Career Support",
      description: "Comprehensive placement assistance and career development programs"
    },
  ];

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentSlide, isAutoPlay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlay(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar */}
          <div className="border-b border-gray-200 py-2 text-sm text-gray-600">
            <div className="flex justify-between items-center">
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+977-1-4112122</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@ismt.edu.np</span>
                </div>
              </div>
              <div className="flex gap-4">
                <a href="#" className="hover:text-primary transition">Virtual Tour</a>
                <a href="#" className="hover:text-primary transition">Downloads</a>
                <a href="#" className="hover:text-primary transition">News</a>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="py-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-primary">ISMT</div>
            <ul className="flex gap-8 items-center">
              <li><a href="#home" className="text-gray-700 hover:text-primary transition font-medium">Home</a></li>
              <li><a href="#about" className="text-gray-700 hover:text-primary transition font-medium">About Us</a></li>
              <li><a href="#programs" className="text-gray-700 hover:text-primary transition font-medium">Courses</a></li>
              <li><a href="#features" className="text-gray-700 hover:text-primary transition font-medium">Facilities</a></li>
              <li><a href="#contact" className="text-gray-700 hover:text-primary transition font-medium">Contact</a></li>
              <li><button className="bg-accent text-white px-6 py-2 rounded-lg hover:opacity-90 transition">Apply Now</button></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section with Carousel */}
      <section id="home" className="pt-32 relative h-screen">
        <div className="relative h-full overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className={`h-full bg-gradient-to-r ${slide.color} flex flex-col justify-center items-center text-white relative`}>
                <div className="absolute inset-0 bg-black opacity-30"></div>
                <div className="relative z-10 text-center max-w-3xl px-4">
                  <h1 className="text-6xl font-bold mb-4">{slide.title}</h1>
                  <h2 className="text-3xl font-semibold mb-4 text-blue-100">{slide.subtitle}</h2>
                  <p className="text-xl mb-8 text-gray-100">{slide.description}</p>
                  <button className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                    Explore Now
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Carousel Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-primary p-2 rounded-full z-20 transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-primary p-2 rounded-full z-20 transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoPlay(false);
                }}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Scholarship Application Form */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">Apply for Scholarship</h2>
          <form className="bg-white p-8 rounded-lg shadow-lg space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="col-span-2 sm:col-span-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="col-span-2 sm:col-span-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <input
              type="tel"
              placeholder="Mobile Number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Latest Qualification"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Select Preferred Course</option>
              <option>BSc (Hons) Computer Systems Engineering - IT</option>
              <option>BA (Hons) Business Management - BBA</option>
              <option>BSc (Hons) International Tourism and Hospitality - BHM</option>
              <option>BSc (Hons) Cyber Security and Digital Forensics</option>
            </select>
            <button
              type="submit"
              className="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              APPLY NOW
            </button>
          </form>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-4 text-primary">Programmes We&apos;re Offering</h2>
          <p className="text-center text-gray-600 mb-16 text-lg">Choose from our diverse range of internationally recognized programs</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4 text-white font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{program.name}</h3>
                <p className="text-sm text-accent font-semibold mb-3">{program.code}</p>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <div className="text-sm text-gray-500 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{program.students} students enrolled</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold text-primary">About The College</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                ISMT College is a premier educational institution dedicated to providing internationally recognized degree programs with a focus on academic excellence and practical industry experience.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our mission is to transform lives through quality education, fostering innovation, critical thinking, and global competencies in our students.
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex gap-4 items-start">
                  <Award className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-primary">Accredited Programs</h3>
                    <p className="text-gray-600">All programs accredited by international universities</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Users className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-primary">Expert Faculty</h3>
                    <p className="text-gray-600">Highly qualified educators with industry experience</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-4xl font-bold text-primary mb-2">2000+</div>
                  <p className="text-gray-600">Graduates</p>
                </div>
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <div className="text-4xl font-bold text-accent mb-2">15+</div>
                  <p className="text-gray-600">Years Excellence</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-4xl font-bold text-primary mb-2">95%</div>
                  <p className="text-gray-600">Placement Rate</p>
                </div>
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <div className="text-4xl font-bold text-accent mb-2">50+</div>
                  <p className="text-gray-600">Industry Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Affiliated University */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">Affiliated University</h2>
          <div className="bg-gray-100 p-12 rounded-lg flex items-center justify-between">
            <div className="flex-1">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                UK
              </div>
              <h3 className="text-3xl font-bold text-primary mb-4">University of Sunderland, UK</h3>
              <p className="text-gray-700 text-lg mb-6">
                Our programs are validated and accredited by the University of Sunderland, a prestigious UK institution known for excellence in higher education and international recognition.
              </p>
              <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-4 text-primary">Success Stories</h2>
          <p className="text-center text-gray-600 mb-16 text-lg">Hear from our alumni and current students</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-primary">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-4 text-primary">Features & Infrastructure</h2>
          <p className="text-center text-gray-600 mb-16 text-lg">State-of-the-art facilities and support services</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* News & Events Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-4 text-primary">Latest News & Events</h2>
          <p className="text-center text-gray-600 mb-16 text-lg">Stay updated with our college activities</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="h-48 bg-gradient-to-r from-primary to-blue-700"></div>
                <div className="p-6">
                  <p className="text-sm text-accent font-semibold mb-2">July {item}, 2024</p>
                  <h3 className="text-xl font-bold text-primary mb-3">College Event & Milestone {item}</h3>
                  <p className="text-gray-600 mb-4">Join us for exciting events and celebrate our academic milestones with the community.</p>
                  <a href="#" className="text-primary font-semibold hover:text-accent transition">Read More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-16 text-primary">Get In Touch</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-primary to-blue-700 text-white p-8 rounded-lg">
              <Phone className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p>+977-1-4112122</p>
              <p>+977-9801060600</p>
            </div>
            <div className="bg-gradient-to-br from-accent to-orange-600 text-white p-8 rounded-lg">
              <Mail className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p>info@ismt.edu.np</p>
              <p>admissions@ismt.edu.np</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-8 rounded-lg">
              <MapPin className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Address</h3>
              <p>ISMT College</p>
              <p>Kathmandu, Nepal</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="mt-12 max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-8 text-primary">Send Us a Message</h3>
            <form onSubmit={handleContactSubmit} className="bg-gray-50 p-8 rounded-lg shadow-lg space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-blue-800 transition disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {statusMsg && (
                <p className={`text-center font-medium ${status === 'error' ? 'text-red-600' : 'text-green-600'}`}>
                  {statusMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">ISMT</h3>
              <p className="text-gray-200">Premier educational institution offering internationally recognized degree programs.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-200">
                <li><a href="#" className="hover:text-accent transition">Home</a></li>
                <li><a href="#" className="hover:text-accent transition">About Us</a></li>
                <li><a href="#" className="hover:text-accent transition">Courses</a></li>
                <li><a href="#" className="hover:text-accent transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Programs</h4>
              <ul className="space-y-2 text-gray-200">
                <li><a href="#" className="hover:text-accent transition">IT Engineering</a></li>
                <li><a href="#" className="hover:text-accent transition">Business Management</a></li>
                <li><a href="#" className="hover:text-accent transition">Hospitality</a></li>
                <li><a href="#" className="hover:text-accent transition">Cyber Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-accent transition">Facebook</a>
                <a href="#" className="hover:text-accent transition">Twitter</a>
                <a href="#" className="hover:text-accent transition">LinkedIn</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-blue-400 pt-8 text-center text-gray-200">
            <p>&copy; 2024 ISMT College. All rights reserved. | Design by v0</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
