import React, { useState } from 'react';
import { Menu, X, Shield, TrendingUp, Users, FileText, Lock, ChevronRight, Mail, Phone, MapPin, BarChart3, PieChart, Briefcase, CheckCircle, ArrowRight, Globe } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Navigation Component
  const Navigation = () => (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Shield className="h-8 w-8 text-blue-400" />
            <span className="text-xl font-bold">Horizon Wealth Advisors</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => setCurrentPage('home')} className="hover:text-blue-400 transition">Home</button>
            <button onClick={() => setCurrentPage('services')} className="hover:text-blue-400 transition">Services</button>
            <button onClick={() => setCurrentPage('about')} className="hover:text-blue-400 transition">About</button>
            <button onClick={() => setCurrentPage('compliance')} className="hover:text-blue-400 transition">Disclosures</button>
            <button onClick={() => setCurrentPage('contact')} className="hover:text-blue-400 transition">Contact</button>
          </div>

          <div className="hidden md:block">
            <button 
              onClick={() => setCurrentPage('portal')}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition flex items-center space-x-2"
            >
              <Lock className="h-4 w-4" />
              <span>Client Portal</span>
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 hover:text-blue-400">Home</button>
            <button onClick={() => { setCurrentPage('services'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 hover:text-blue-400">Services</button>
            <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 hover:text-blue-400">About</button>
            <button onClick={() => { setCurrentPage('compliance'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 hover:text-blue-400">Disclosures</button>
            <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 hover:text-blue-400">Contact</button>
            <button onClick={() => { setCurrentPage('portal'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 bg-blue-600 rounded mt-2">Client Portal</button>
          </div>
        )}
      </div>
    </nav>
  );

  // Home Page
  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Your Wealth, Our Commitment</h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-200">Fiduciary investment advisory services built on trust and transparency</p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button onClick={() => setCurrentPage('contact')} className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-lg font-semibold transition flex items-center justify-center space-x-2">
                <span>Schedule Consultation</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={() => setCurrentPage('services')} className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition">
                Our Services
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Us</h2>
          <p className="text-xl text-slate-600">Registered Investment Advisor committed to your financial success</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
            <Shield className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Fiduciary Standard</h3>
            <p className="text-slate-600">We are legally and ethically bound to act in your best interest at all times, with complete transparency.</p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
            <TrendingUp className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Personalized Strategy</h3>
            <p className="text-slate-600">Custom investment portfolios tailored to your unique financial goals, risk tolerance, and timeline.</p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
            <Lock className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Secure Client Portal</h3>
            <p className="text-slate-600">24/7 access to your portfolio, statements, and documents through our encrypted client platform.</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">$2.5B+</div>
              <div className="text-slate-300">Assets Under Management</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">1,200+</div>
              <div className="text-slate-300">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">25+</div>
              <div className="text-slate-300">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">98%</div>
              <div className="text-slate-300">Client Retention</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Financial Journey?</h2>
          <p className="text-xl mb-8 text-blue-100">Schedule a complimentary consultation with our advisory team</p>
          <button onClick={() => setCurrentPage('contact')} className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );

  // Services Page
  const ServicesPage = () => (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">Our Services</h1>
          <p className="text-xl text-slate-600">Comprehensive wealth management solutions</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <BarChart3 className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold mb-4">Portfolio Management</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Customized asset allocation strategies</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Active portfolio rebalancing and tax-loss harvesting</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Performance monitoring and reporting</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <PieChart className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold mb-4">Financial Planning</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Retirement income planning and distribution strategies</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Estate and legacy planning coordination</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Tax-efficient wealth strategies</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <Briefcase className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold mb-4">Risk Management</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Insurance needs analysis and optimization</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Portfolio risk assessment and mitigation</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Asset protection strategies</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <Users className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold mb-4">Wealth Transfer</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Charitable giving strategies and donor-advised funds</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Multi-generational wealth planning</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                <span>Trust and estate coordination with legal counsel</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  // About Page
  const AboutPage = () => (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">About Us</h1>
          <p className="text-xl text-slate-600">Building lasting relationships through trusted financial guidance</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-slate-600 mb-4 text-lg leading-relaxed">
              At Horizon Wealth Advisors, we believe that successful wealth management begins with understanding your unique story, goals, and values. As a registered investment advisor, we are held to the highest fiduciary standard in the industry.
            </p>
            <p className="text-slate-600 mb-4 text-lg leading-relaxed">
              Our team combines deep financial expertise with a commitment to personalized service. We take the time to understand what matters most to you, then craft strategies designed to help you achieve your objectives while managing risk appropriately.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Transparency, integrity, and putting your interests first are not just values we espouse—they are the foundation of everything we do.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-slate-100 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-6">Our Credentials</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">SEC Registered Investment Advisor (RIA)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Certified Financial Planner® (CFP®) professionals</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Chartered Financial Analyst® (CFA®) designation holders</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">Member of NAPFA (National Association of Personal Financial Advisors)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">FINRA/SIPC compliant custodial relationships</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  // Compliance Page
  const CompliancePage = () => (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center mb-6">
            <FileText className="h-10 w-10 text-blue-600 mr-4" />
            <h1 className="text-4xl font-bold text-slate-900">Regulatory Disclosures</h1>
          </div>

          <div className="space-y-8 text-slate-700">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-slate-900">Important Information</h2>
              <p className="mb-4 leading-relaxed">
                Horizon Wealth Advisors is a registered investment advisor with the Securities and Exchange Commission (SEC). Registration does not imply a certain level of skill or training.
              </p>
              <p className="leading-relaxed">
                Our Form ADV Part 2A (Firm Brochure) and Part 2B (Brochure Supplements) are available for review and contain important information about our advisory services, fees, business practices, and potential conflicts of interest.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-slate-900">Investment Risks</h2>
              <p className="mb-4 leading-relaxed">
                All investments involve risk, including the potential loss of principal. Past performance does not guarantee future results. Different types of investments involve varying degrees of risk, and there can be no assurance that any specific investment strategy will be suitable or profitable for a particular client.
              </p>
              <p className="leading-relaxed">
                Market conditions, economic factors, and individual circumstances can significantly impact investment performance. We encourage all clients to carefully review their risk tolerance and investment objectives with their advisor.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-slate-900">Privacy Policy</h2>
              <p className="leading-relaxed">
                We are committed to protecting your personal and financial information. We maintain physical, electronic, and procedural safeguards to guard your nonpublic personal information. We do not sell client information to third parties. For complete details, please review our Privacy Policy document.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-slate-900">Required Documents</h2>
              <div className="bg-blue-50 p-6 rounded-lg">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="font-semibold">Form ADV Part 2A</span>
                    <span className="ml-2 text-slate-600">(Firm Brochure)</span>
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="font-semibold">Form ADV Part 2B</span>
                    <span className="ml-2 text-slate-600">(Brochure Supplement)</span>
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="font-semibold">Privacy Policy</span>
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="font-semibold">Client Relationship Summary (Form CRS)</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className="border-t pt-6">
              <p className="text-sm text-slate-500 leading-relaxed">
                For questions about our regulatory status or to request copies of disclosure documents, please contact our compliance department at compliance@horizonwealth.example or call (555) 123-4567.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );

  // Contact Page
  const ContactPage = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">Get In Touch</h1>
          <p className="text-xl text-slate-600">Schedule your complimentary consultation today</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-blue-600 mr-4 mt-1" />
                  <div>
                    <div className="font-semibold text-slate-900">Main Office</div>
                    <div className="text-slate-600">123 Financial Plaza, Suite 1000</div>
                    <div className="text-slate-600">New York, NY 10022</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-blue-600 mr-4 mt-1" />
                  <div>
                    <div className="font-semibold text-slate-900">Phone</div>
                    <div className="text-slate-600">(555) 123-4567</div>
                    <div className="text-slate-500 text-sm">Mon-Fri 8:00 AM - 6:00 PM EST</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-blue-600 mr-4 mt-1" />
                  <div>
                    <div className="font-semibold text-slate-900">Email</div>
                    <div className="text-slate-600">info@horizonwealth.example</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Office Hours</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold">By Appointment</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Schedule a Consultation</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="John Smith" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="(555) 123-4567" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">How Can We Help?</label>
                <textarea rows="4" className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Tell us about your financial goals..."></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition flex items-center justify-center space-x-2">
                <span>Submit Request</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <p className="text-sm text-slate-500 text-center">
                By submitting this form, you agree to our Privacy Policy. We will never share your information with third parties.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  // Client Portal Login
  const PortalLogin = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });

    const handleLogin = (e) => {
      e.preventDefault();
      if (credentials.username && credentials.password) {
        setIsLoggedIn(true);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Lock className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Client Portal</h2>
            <p className="text-slate-600">Secure access to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Username</label>
              <input 
                type="text" 
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                placeholder="Enter your username" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <input 
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                placeholder="Enter your password" 
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700">Forgot password?</a>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition flex items-center justify-center space-x-2">
              <Lock className="h-5 w-5" />
              <span>Sign In</span>
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-center space-x-2 text-sm text-slate-600">
              <Shield className="h-4 w-4 text-green-600" />
              <span>256-bit SSL encrypted connection</span>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Need help accessing your account? <br />
            <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">Contact Support</a>
          </p>
        </div>
      </div>
    );
  };

  // Client Dashboard
  const ClientDashboard = () => (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Client Dashboard</h1>
          <button onClick={() => setIsLoggedIn(false)} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, John</h2>
          <p className="text-slate-600">Last login: October 11, 2025 at 9:42 AM</p>
        </div>

        {/* Portfolio Summary */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-600 font-semibold">Total Portfolio Value</h3>
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-2">$1,847,293</div>
            <div className="text-green-600 text-sm font-semibold">+8.4% YTD</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-600 font-semibold">Monthly Income</h3>
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-2">$6,842</div>
            <div className="text-slate-600 text-sm">From dividends & interest</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-600 font-semibold">Asset Allocation</h3>
              <PieChart className="h-6 w-6 text-purple-600" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Equities</span>
                <span className="font-semibold">62%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Fixed Income</span>
                <span className="font-semibold">28%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Alternatives</span>
                <span className="font-semibold">10%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition flex items-center justify-between">
                <span className="font-semibold">View Account Statements</span>
                <ChevronRight className="h-5 w-5 text-slate-400" />
              </button>
              <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition flex items-center justify-between">
                <span className="font-semibold">Download Tax Documents</span>
                <ChevronRight className="h-5 w-5 text-slate-400" />
              </button>
              <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition flex items-center justify-between">
                <span className="font-semibold">Schedule Advisor Meeting</span>
                <ChevronRight className="h-5 w-5 text-slate-400" />
              </button>
              <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition flex items-center justify-between">
                <span className="font-semibold">Update Personal Information</span>
                <ChevronRight className="h-5 w-5 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <div className="font-semibold">Dividend Received</div>
                <div className="text-sm text-slate-600">XYZ Tech Inc. - $142.50</div>
                <div className="text-xs text-slate-400">October 8, 2025</div>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <div className="font-semibold">Portfolio Rebalancing</div>
                <div className="text-sm text-slate-600">Annual rebalancing completed</div>
                <div className="text-xs text-slate-400">October 5, 2025</div>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <div className="font-semibold">Document Uploaded</div>
                <div className="text-sm text-slate-600">Q3 2025 Performance Report</div>
                <div className="text-xs text-slate-400">October 1, 2025</div>
              </div>
            </div>
          </div>
        </div>

        {/* Advisor Contact */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl shadow-lg p-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Questions about your portfolio?</h3>
              <p className="text-blue-100">Your dedicated advisor team is here to help</p>
            </div>
            <div className="flex space-x-4">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition flex items-center space-x-2">
                <Phone className="h-5 w-5" />
                <span>Call Now</span>
              </button>
              <button className="bg-blue-700 hover:bg-blue-800 px-6 py-3 rounded-lg font-semibold transition flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>Send Message</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Horizon Wealth</span>
            </div>
            <p className="text-slate-400 text-sm">
              Registered Investment Advisor committed to your financial success
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Portfolio Management</a></li>
              <li><a href="#" className="hover:text-white transition">Financial Planning</a></li>
              <li><a href="#" className="hover:text-white transition">Risk Management</a></li>
              <li><a href="#" className="hover:text-white transition">Wealth Transfer</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Our Team</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Form ADV</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Form CRS</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8">
          <div className="text-center text-slate-400 text-sm">
            <p className="mb-2">
              © 2025 Horizon Wealth Advisors. All rights reserved. SEC Registered Investment Advisor.
            </p>
            <p className="text-xs">
              Check the background of this firm on FINRA's BrokerCheck. This is a demonstration prototype for presentation purposes.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="flex-grow">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'services' && <ServicesPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'compliance' && <CompliancePage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'portal' && !isLoggedIn && <PortalLogin />}
        {currentPage === 'portal' && isLoggedIn && <ClientDashboard />}
      </div>
      {currentPage !== 'portal' && <Footer />}
    </div>
  );
};

export default App;