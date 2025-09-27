'use client'
import React, { useState, useEffect } from 'react';
import { Menu, X, Star, CheckCircle, Users, BookOpen, Award, Phone, Mail, MapPin, ChevronRight, Play } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";


const IELTSHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Users className="w-8 h-8 text-white" />,
      title: "Speaking Practice",
      description: "One-on-one speaking sessions with certified IELTS trainers to boost your confidence and fluency.",
      color: "from-emerald-50 to-teal-50",
      iconBg: "bg-gradient-to-r from-emerald-500 to-teal-500"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-white" />,
      title: "Mock Tests",
      description: "Comprehensive practice tests that mirror the actual IELTS exam format and difficulty level.",
      color: "from-violet-50 to-purple-50",
      iconBg: "bg-gradient-to-r from-violet-500 to-purple-500"
    },
    {
      icon: <Award className="w-8 h-8 text-white" />,
      title: "AI Band Score Predictor",
      description: "Advanced AI technology that accurately predicts your IELTS band score before the actual test.",
      color: "from-amber-50 to-orange-50",
      iconBg: "bg-gradient-to-r from-amber-500 to-orange-500"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-white" />,
      title: "Guaranteed Results",
      description: "Proven methodology with 95% success rate in helping students achieve their target band scores.",
      color: "from-rose-50 to-pink-50",
      iconBg: "bg-gradient-to-r from-rose-500 to-pink-500"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      score: "8.5",
      text: "The speaking practice sessions were incredible! I went from 6.5 to 8.5 in just 3 months. The personalized feedback made all the difference.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b372?w=150&h=150&fit=crop&crop=face",
      country: "🇺🇸 USA"
    },
    {
      name: "Ahmed Rahman",
      score: "7.5",
      text: "The mock tests prepared me perfectly for the real exam. The AI predictions were spot-on with my actual results!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      country: "🇦🇪 UAE"
    },
    {
      name: "Maria Garcia",
      score: "8.0",
      text: "Outstanding support throughout my journey. The tutors are patient, knowledgeable, and truly care about your success.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      country: "🇪🇸 Spain"
    }
  ];

  return (
    <div className="min-h-screen  bg-slate-50">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 50
        ? 'bg-white/95 backdrop-blur-xl shadow-xl shadow-slate-200/20'
        : 'bg-white/80 backdrop-blur-md shadow-lg shadow-slate-100/50'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-xl group-hover:shadow-indigo-500/40 transition-all duration-300 group-hover:scale-105">
                  <span className="text-white font-bold text-xl">IE</span>
                </div>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>
              <span className="ml-4 text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                IELTS Elite
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-1">
                {['Home', 'Courses', 'Mock Tests', 'About', 'Contact'].map((item, index) => (
                  <a key={item} href="#" className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 hover:bg-slate-100 ${index === 0
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-slate-600 hover:text-slate-900'
                    }`}>
                    {item}
                  </a>
                ))}
                <button className="ml-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 cursor-pointer">
                  Free Trial
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-105"
              >
                <div className="w-6 h-6 relative">
                  <span className={`absolute block w-6 h-0.5 bg-slate-600 transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 top-3' : 'top-1.5'
                    }`}></span>
                  <span className={`absolute block w-6 h-0.5 bg-slate-600 transform transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'top-3'
                    }`}></span>
                  <span className={`absolute block w-6 h-0.5 bg-slate-600 transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 top-3' : 'top-4.5'
                    }`}></span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}>
            <div className="px-2 pt-4 pb-6 space-y-2 bg-gradient-to-br from-white to-slate-50 rounded-2xl mt-4 shadow-xl shadow-slate-200/50 border border-slate-100">
              {['Home', 'Courses', 'Mock Tests', 'About', 'Contact'].map((item, index) => (
                <a key={item} href="#" className={`block px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 transform hover:translate-x-2 ${index === 0
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}>
                  {item}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl text-base font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-500/25 mt-4">
                Free Trial
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50"></div>
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-gradient-to-tr from-pink-400/20 to-violet-400/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-left space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-white/20 shadow-lg shadow-slate-200/50">
                <Star className="w-4 h-4 text-amber-500 mr-2" />
                <span className="text-sm font-medium text-slate-700">Rated #1 IELTS Institute</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-slate-900">Master IELTS</span>
                <br />
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  with Excellence
                </span>
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
                Transform your English proficiency with our AI-powered learning system, expert mentorship, and proven strategies. Join 15,000+ students who achieved their dream scores.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/40 flex items-center justify-center cursor-pointer">
                  Start Your Journey
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                <button className="group border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-2xl text-lg font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 flex items-center justify-center cursor-pointer">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Watch Demo
                </button>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-center justify-center md:justify-start md:space-x-8 space-y-6 md:space-y-0 pt-4 text-center md:text-left">
                {/* Students */}
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-3">
                    {[
                      "https://images.unsplash.com/photo-1494790108755-2616b612b372?w=40&h=40&fit=crop&crop=face",
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
                      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
                    ].map((src, i) => (
                      <img
                        key={i}
                        className="w-10 h-10 rounded-full border-2 border-white shadow-lg hover:scale-110 transition-transform duration-300"
                        src={src}
                        alt=""
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">15,000+ students</p>
                    <p className="text-xs text-slate-500">achieved 7+ band score</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">4.9/5</p>
                    <p className="text-xs text-slate-500">from 2,500+ reviews</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="relative px-4 sm:px-6 md:px-0 overflow-visible">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-slate-300/50 p-8 transform rotate-1 hover:rotate-0 transition-all duration-500 border border-white/50">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                    alt="Students studying"
                    className="rounded-2xl w-full h-80 object-cover shadow-lg"
                  />

                  {/* Floating elements */}
                  <div className="absolute -top-6 -right-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-emerald-500/25 animate-bounce">
                    <div className="text-lg">97%</div>
                    <div className="text-sm opacity-90">Success Rate</div>
                  </div>

                  <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-violet-500 to-purple-500 text-white p-4 rounded-2xl shadow-xl shadow-violet-500/25 hover:scale-110 transition-transform duration-300">
                    <div className="text-2xl font-bold">8.2</div>
                    <div className="text-sm opacity-90">Avg Band Score</div>
                  </div>

                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-slate-700">Live Classes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-white"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-slate-100 rounded-full mb-6">
              <Award className="w-4 h-4 text-indigo-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Premium Features</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
              Why Students Choose
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> IELTS Elite</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Experience the perfect blend of cutting-edge technology, expert guidance, and personalized learning paths designed for your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className={`group relative bg-gradient-to-br ${feature.color} rounded-3xl p-8 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 transform hover:-translate-y-2 border border-white/50`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent rounded-3xl"></div>
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.iconBg} rounded-2xl shadow-lg group-hover:scale-110 transition-all duration-300 mb-6`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-slate-800 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-white/20 to-transparent rounded-3xl transform translate-x-8 translate-y-8"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%23ffffff%27 fill-opacity=%270.05%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
              <Star className="w-4 h-4 text-amber-400 mr-2" />
              <span className="text-sm font-medium text-white/90">Success Stories</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Students Love Our
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent"> Results</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Real stories from real students who transformed their IELTS scores and achieved their dreams
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group bg-white/10 backdrop-blur-xl rounded-3xl p-8 hover:bg-white/15 transition-all duration-500 transform hover:-translate-y-2 border border-white/20 shadow-2xl shadow-black/20">
                <div className="flex items-center mb-6">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover ring-4 ring-white/20 group-hover:ring-white/30 transition-all duration-300"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                      {testimonial.score}
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                    <p className="text-slate-300 text-sm">{testimonial.country}</p>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                <blockquote className="text-slate-200 leading-relaxed text-lg italic group-hover:text-white transition-colors duration-300">
                  &quot;{testimonial.text}&quot;
                </blockquote>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Band Score Achievement</span>
                    <div className="flex items-center space-x-2">
                      <div className="text-2xl font-bold text-emerald-400">{testimonial.score}</div>
                      <div className="text-xs text-slate-400">/9.0</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center group">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-xl group-hover:shadow-indigo-500/40 transition-all duration-300 group-hover:scale-105">
                    <span className="text-white font-bold text-xl">IE</span>
                  </div>
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                </div>
                <span className="ml-4 text-2xl font-bold">IELTS Elite</span>
              </div>

              <p className="text-slate-400 leading-relaxed max-w-md">
                Empowering students worldwide to achieve their IELTS dreams through innovative learning solutions, expert guidance, and proven methodologies.
              </p>

              <div className="flex space-x-4">
                {[
                  { name: "Facebook", icon: <FaFacebookF /> },
                  { name: "Twitter", icon: <FaTwitter /> },
                  { name: "LinkedIn", icon: <FaLinkedinIn /> },
                  { name: "Instagram", icon: <FaInstagram /> },
                ].map(({ name, icon }) => (
                  <div
                    key={name}
                    className="w-12 h-12 bg-slate-800 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer group shadow-lg hover:shadow-xl hover:shadow-indigo-500/25 hover:scale-110"
                  >
                    <span className="text-xl text-gray-400 group-hover:text-white transition-colors duration-300">
                      {icon}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
                <h4 className="font-semibold mb-3 text-slate-200 text-center md:text-left">
                  Stay Updated
                </h4>
                <div className="flex flex-col md:flex-row md:space-x-3 space-y-3 md:space-y-0">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-sm 
                 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent 
                 transition-all duration-300"
                  />
                  <button className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 rounded-xl text-sm 
                       font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 
                       shadow-lg hover:shadow-xl hover:shadow-indigo-500/25 cursor-pointer">
                    Subscribe
                  </button>
                </div>
              </div>

            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-200">Quick Links</h3>
              <ul className="space-y-3">
                {['Courses', 'Mock Tests', 'Speaking Practice', 'Writing Assistance', 'Success Stories', 'Free Resources'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors duration-300 flex items-center group">
                      <ChevronRight className="w-4 h-4 mr-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-200">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mr-4 group-hover:bg-indigo-600 transition-colors duration-300">
                    <Phone className="w-5 h-5 text-indigo-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Call us</p>
                    <p className="text-white font-semibold">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mr-4 group-hover:bg-purple-600 transition-colors duration-300">
                    <Mail className="w-5 h-5 text-purple-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Email us</p>
                    <p className="text-white font-semibold">hello@ieltselite.com</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mr-4 group-hover:bg-emerald-600 transition-colors duration-300">
                    <MapPin className="w-5 h-5 text-emerald-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Visit us</p>
                    <p className="text-white font-semibold">123 Learning Avenue<br />Education District, LC 12345</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-4 border border-indigo-500/20">
                <p className="text-sm text-slate-300 mb-2">🎯 Free Consultation</p>
                <p className="text-white font-semibold">Book your personalized IELTS assessment today!</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-16 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-slate-400 text-sm">
                © 2024 IELTS Elite. All rights reserved. Crafted with ❤️ for student success.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-300">Privacy Policy</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-300">Terms of Service</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-300">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IELTSHomepage;