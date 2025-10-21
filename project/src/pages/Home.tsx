import { MapPin, Package, Settings } from 'lucide-react';
import Button from '../components/Button';
import NewsletterSignup from '../components/NewsletterSignup';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: Settings,
      title: 'System & Process Consulting',
      description: 'Custom business mapping and workflow design tailored to your trade business needs.'
    },
    {
      icon: Package,
      title: 'Business-in-a-Box Models',
      description: 'Pre-built Google Drive business systems ready to launch and scale immediately.'
    },
    {
      icon: MapPin,
      title: 'Done-For-You Setup',
      description: 'Xero templates, website & Google Business profile setup handled completely.'
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-white to-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <img
              src="/Buisness Brain Black Logo Transparent.png"
              alt="BusinessBrain Logo"
              className="h-24 w-auto mx-auto mb-8"
            />
            <h1 className="text-5xl md:text-6xl font-bold text-[#222222] mb-6">
              You Found What Works - Now Make It Repeatable
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              BusinessBrain helps trade and excavation companies systemise, process-map, and scale their business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => onNavigate('contact')}>
                Book a Consultation
              </Button>
              <Button variant="secondary" onClick={() => onNavigate('systems')}>
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-[#5ED9EB] bg-opacity-10 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-7 w-7 text-[#5ED9EB]" />
                </div>
                <h3 className="text-xl font-bold text-[#222222] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-6">
              Results That Speak for Themselves
            </h2>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <p className="text-lg text-gray-600 italic mb-4">
                "Working with BusinessBrain transformed how we operate. What used to take hours now takes minutes, and our team finally has clarity on every process."
              </p>
              <p className="text-[#222222] font-semibold">— Client Testimonial</p>
              <p className="text-gray-500 text-sm">Excavation Company Owner</p>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSignup />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-6">
            Ready to Systemise Your Business?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's build the foundation for sustainable growth and operational excellence.
          </p>
          <Button onClick={() => onNavigate('contact')}>
            Get Started Today
          </Button>
        </div>
      </section>
    </div>
  );
}
