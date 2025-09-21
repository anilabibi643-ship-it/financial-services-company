'use client';

import { useEffect, useState } from 'react';

export default function FinancialServices() {
  // Animated counters ke liye state
  const [clients, setClients] = useState(0);
  const [projects, setProjects] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [awards, setAwards] = useState(0);

  useEffect(() => {
    let clientInterval = setInterval(() => {
      setClients((prev) => (prev < 500 ? prev + 5 : 500));
    }, 30);

    let projectInterval = setInterval(() => {
      setProjects((prev) => (prev < 1200 ? prev + 10 : 1200));
    }, 20);

    let revenueInterval = setInterval(() => {
      setRevenue((prev) => (prev < 50 ? prev + 1 : 50));
    }, 100);

    let awardInterval = setInterval(() => {
      setAwards((prev) => (prev < 25 ? prev + 1 : 25));
    }, 200);

    return () => {
      clearInterval(clientInterval);
      clearInterval(projectInterval);
      clearInterval(revenueInterval);
      clearInterval(awardInterval);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-r from-indigo-500 via-blue-600 to-purple-700 text-white overflow-hidden">
      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <span className="absolute top-10 left-5 text-5xl opacity-20 animate-bounce">💰</span>
        <span className="absolute top-32 right-10 text-6xl opacity-20 animate-pulse">📊</span>
        <span className="absolute bottom-20 left-20 text-5xl opacity-20 animate-ping">🏦</span>
        <span className="absolute bottom-32 right-32 text-6xl opacity-20 animate-bounce">💹</span>
      </div>

      {/* Navbar */}
      <header className="relative z-10 flex justify-between items-center p-6 bg-white/10 backdrop-blur-md rounded-b-2xl">
        <h1 className="text-2xl font-bold">💼 FinServe Co.</h1>
        <nav className="space-x-6 font-medium">
          <a href="#services" className="hover:text-yellow-300">Services</a>
          <a href="#stats" className="hover:text-yellow-300">Stats</a>
          <a href="#about" className="hover:text-yellow-300">About</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 text-center py-20 px-6">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
          Your Trusted <span className="text-yellow-300">Financial Partner</span>
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-100 mb-8">
          Providing expert financial solutions in investments, loans, insurance, and wealth management. 
          Secure your future with confidence.
        </p>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-indigo-900 px-6 py-3 rounded-xl font-bold transition">
          Get Started
        </button>
      </section>

      {/* Services Section */}
      <section id="services" className="relative z-10 py-16 px-6 bg-white text-gray-800 rounded-t-3xl">
        <h3 className="text-3xl font-bold text-center mb-12 text-indigo-700">Our Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-50 shadow-md p-6 rounded-2xl hover:shadow-lg transition">
            <span className="text-4xl">💹</span>
            <h4 className="text-xl font-bold mt-4">Investment Planning</h4>
            <p className="mt-2 text-gray-600">
              Maximize your wealth with smart investment strategies tailored for you.
            </p>
          </div>
          <div className="bg-gray-50 shadow-md p-6 rounded-2xl hover:shadow-lg transition">
            <span className="text-4xl">🏦</span>
            <h4 className="text-xl font-bold mt-4">Business Loans</h4>
            <p className="mt-2 text-gray-600">
              Easy financing options to grow and expand your business operations.
            </p>
          </div>
          <div className="bg-gray-50 shadow-md p-6 rounded-2xl hover:shadow-lg transition">
            <span className="text-4xl">🛡️</span>
            <h4 className="text-xl font-bold mt-4">Insurance Solutions</h4>
            <p className="mt-2 text-gray-600">
              Protect your family and assets with our trusted insurance plans.
            </p>
          </div>
          <div className="bg-gray-50 shadow-md p-6 rounded-2xl hover:shadow-lg transition">
            <span className="text-4xl">📊</span>
            <h4 className="text-xl font-bold mt-4">Wealth Management</h4>
            <p className="mt-2 text-gray-600">
              Professional advisory to manage and grow your financial portfolio.
            </p>
          </div>
          <div className="bg-gray-50 shadow-md p-6 rounded-2xl hover:shadow-lg transition">
            <span className="text-4xl">💳</span>
            <h4 className="text-xl font-bold mt-4">Credit & Debit Services</h4>
            <p className="mt-2 text-gray-600">
              Hassle-free card services to make your transactions easier.
            </p>
          </div>
          <div className="bg-gray-50 shadow-md p-6 rounded-2xl hover:shadow-lg transition">
            <span className="text-4xl">👨‍💼</span>
            <h4 className="text-xl font-bold mt-4">Advisory & Consultancy</h4>
            <p className="mt-2 text-gray-600">
              Get expert guidance for all your financial and business decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="relative z-10 py-20 px-6 text-center bg-indigo-800">
        <h3 className="text-3xl font-bold mb-12">Our Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-indigo-700 rounded-xl shadow-md">
            <span className="text-4xl">👥</span>
            <h4 className="text-3xl font-extrabold mt-3">{clients}+</h4>
            <p className="mt-1">Happy Clients</p>
          </div>
          <div className="p-6 bg-indigo-700 rounded-xl shadow-md">
            <span className="text-4xl">📂</span>
            <h4 className="text-3xl font-extrabold mt-3">{projects}+</h4>
            <p className="mt-1">Projects Done</p>
          </div>
          <div className="p-6 bg-indigo-700 rounded-xl shadow-md">
            <span className="text-4xl">💵</span>
            <h4 className="text-3xl font-extrabold mt-3">${revenue}M</h4>
            <p className="mt-1">Revenue</p>
          </div>
          <div className="p-6 bg-indigo-700 rounded-xl shadow-md">
            <span className="text-4xl">🏆</span>
            <h4 className="text-3xl font-extrabold mt-3">{awards}</h4>
            <p className="mt-1">Awards Won</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">About Us</h3>
        <p className="max-w-2xl mx-auto text-lg text-gray-100">
          FinServe Co. has been empowering businesses and individuals for over 20 years 
          with innovative financial solutions. Our mission is to help you achieve financial 
          freedom with trust, security, and expertise.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-16 px-6 bg-white text-gray-800 rounded-t-3xl">
        <h3 className="text-3xl font-bold text-center mb-8 text-indigo-700">Contact Us</h3>
        <form className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" placeholder="Your Name" className="p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500" />
          <input type="email" placeholder="Your Email" className="p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500" />
          <textarea placeholder="Your Message" className="md:col-span-2 p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500" rows={4}></textarea>
          <button className="md:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-sm text-gray-200 bg-black/30 mt-10">
        © {new Date().getFullYear()} FinServe Co. | All Rights Reserved
      </footer>
    </div>
  );
}
