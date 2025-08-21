import React, { useState } from 'react';
import { Phone, Mail, MapPin, Leaf, PoundSterling, Heart, Zap, ArrowRight, CheckCircle } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    message: ''
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission to henry@tovt.net
    console.log('Form submitted to henry@tovt.net:', formData);
    
    setShowConfirmation(true);
    setFormData({ name: '', email: '', phone: '', location: '', message: '' });
    
    // Hide confirmation after 5 seconds
    setTimeout(() => setShowConfirmation(false), 5000);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-green-800 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-green-800">GreenHerd Solutions</span>
            </div>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors"
            >
              Request Quote
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-stone-100 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-green-900 leading-tight mb-6">
              Sustainable Land Solutions,
              <span className="text-green-600 block">Powered by Goats</span>
            </h1>
            <p className="text-xl text-green-700 mb-4 max-w-3xl mx-auto">
              Eco-friendly vegetation control for farms, estates, and local councils
            </p>
            <p className="text-lg text-green-600 mb-8 font-semibold">
              From £0.30/m² • Professional service • Chemical-free
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-green-900 mb-6">
            Why Choose Goat Grazing?
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Professional goat grazing offers chemical-free vegetation control that's environmentally responsible and cost-effective. 
            Our services help farms, estates, and councils maintain healthy ecosystems whilst controlling invasive species and promoting biodiversity.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-900 mb-4">Our Services</h2>
            <p className="text-gray-600">Professional land management from £0.30/m²</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-3">
                Vegetation & Weed Control
              </h3>
              <p className="text-gray-600 mb-4">
                Natural removal of invasive species and brush clearing without harmful chemicals.
              </p>
              <button className="text-green-600 font-semibold hover:text-green-700 flex items-center">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-3">
                Estate & Farmland Management
              </h3>
              <p className="text-gray-600 mb-4">
                Comprehensive land maintenance for large properties with sustainable grazing programmes.
              </p>
              <button className="text-green-600 font-semibold hover:text-green-700 flex items-center">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-3">
                Eco Restoration & Habitat Support
              </h3>
              <p className="text-gray-600 mb-4">
                Native species promotion and ecosystem balance through strategic grazing.
              </p>
              <button className="text-green-600 font-semibold hover:text-green-700 flex items-center">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-900 mb-4">
              Why Choose GreenHerd Solutions?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">🌱 Eco-Friendly</h3>
              <p className="text-gray-600">Chemical-free, natural solutions that protect the environment</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <PoundSterling className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">🐐 Cost-Effective</h3>
              <p className="text-gray-600">From £0.30/m² - affordable alternative to mechanical clearing</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">💚 Safe for Wildlife</h3>
              <p className="text-gray-600">Promotes biodiversity and protects native species</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">⚡ Efficient & Scalable</h3>
              <p className="text-gray-600">Handles projects from small plots to large estates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section id="contact" className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-green-900 mb-4">
              Get a Free Site Assessment
            </h2>
            <p className="text-green-700">
              Let us evaluate your land and provide a customised quote
            </p>
          </div>

          {showConfirmation && (
            <div className="bg-green-600 text-white p-4 rounded-lg mb-8 flex items-center">
              <CheckCircle className="w-5 h-5 mr-3" />
              <span>Thank you! We'll be in touch within 24 hours.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Location / Land Size
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="e.g. Surrey, 2 hectares"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message / Requirements
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Tell us about your land management requirements..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              Request Callback
            </button>
          </form>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-900 mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-stone-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-4 italic">
                "GreenHerd transformed our overgrown estate brilliantly. Cost-effective and the goats were fascinating to watch work!"
              </p>
              <div className="font-semibold text-green-900">Sarah Mitchell</div>
              <div className="text-sm text-gray-600">Estate Owner, Surrey</div>
            </div>

            <div className="bg-stone-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-4 italic">
                "Perfect eco-friendly solution for our nature reserve. Excellent results whilst supporting local biodiversity."
              </p>
              <div className="font-semibold text-green-900">David Thompson</div>
              <div className="text-sm text-gray-600">Parks Director, Hampshire Council</div>
            </div>

            <div className="bg-stone-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-4 italic">
                "Incredibly efficient and environmentally friendly. Our farm looks brilliant and we're proud to use sustainable practices."
              </p>
              <div className="font-semibold text-green-900">Rachel Foster</div>
              <div className="text-sm text-gray-600">Organic Farm Owner, Kent</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">GreenHerd Solutions</span>
              </div>
              <p className="text-green-200">
                Sustainable land management through professional goat grazing services.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-green-200">
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>Hello@GreenHerd.co.uk</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>Contact us for phone consultation</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2 text-green-200">
                <div><a href="#" className="hover:text-white transition-colors">Services</a></div>
                <div><a href="#" className="hover:text-white transition-colors">About Us</a></div>
                <div><a href="#contact" className="hover:text-white transition-colors">Get Quote</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Contact</a></div>
              </div>
            </div>
          </div>

          <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-200">
            <p>&copy; 2025 GreenHerd Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;