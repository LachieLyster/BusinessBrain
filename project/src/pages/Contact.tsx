import { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import Button from '../components/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-white to-[#F5F5F5] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#222222] mb-6">
            Ready to Organise Your Business? Let's Talk.
          </h1>
          <p className="text-xl text-gray-600">
            Get in touch to discuss how we can help systemise and scale your business.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-[#222222] mb-6">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Whether you're looking to build complete systems, need a Business-in-a-Box solution, or just want to explore your options, we're here to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#5ED9EB] bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-[#5ED9EB]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#222222] mb-1">Email</h3>
                    <a
                      href="mailto:sales@businessbrain.co.nz"
                      className="text-gray-600 hover:text-[#5ED9EB] transition-colors"
                    >
                      sales@businessbrain.co.nz
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#5ED9EB] bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-[#5ED9EB]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#222222] mb-1">Response Time</h3>
                    <p className="text-gray-600">
                      We typically respond within 24 hours on business days.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-[#5ED9EB] bg-opacity-10 rounded-xl border border-[#5ED9EB] border-opacity-20">
                <h3 className="font-bold text-[#222222] mb-2">
                  What Happens Next?
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>1. Submit your enquiry using the form</li>
                  <li>2. We'll review your needs and respond within 24 hours</li>
                  <li>3. Schedule a consultation to discuss your business</li>
                  <li>4. Receive a tailored proposal for your situation</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              {submitted ? (
                <div className="h-full flex items-center justify-center text-center">
                  <div>
                    <div className="w-16 h-16 bg-[#5ED9EB] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="h-8 w-8 text-[#5ED9EB]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#222222] mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-gray-600">
                      Thanks for reaching out. We'll be in touch soon.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#222222] mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5ED9EB] focus:border-transparent outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#222222] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5ED9EB] focus:border-transparent outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#222222] mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5ED9EB] focus:border-transparent outline-none transition-all"
                      placeholder="Optional"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#222222] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5ED9EB] focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Tell us about your business and what you're looking for..."
                    />
                  </div>

                  <Button type="submit" variant="primary">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
