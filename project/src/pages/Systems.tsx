import { CheckCircle, Calendar, FileText, Users } from 'lucide-react';
import Button from '../components/Button';

interface SystemsProps {
  onNavigate: (page: string) => void;
}

export default function Systems({ onNavigate }: SystemsProps) {
  const benefits = [
    'Process mapping sessions to identify inefficiencies',
    'Creation of standardised workflows for quoting, safety, HR, and job tracking',
    'Custom documentation tailored to your business',
    'Training and implementation support'
  ];

  const packages = [
    {
      icon: Calendar,
      title: 'Weekly Sessions',
      description: 'Ongoing consultation to continuously refine and optimise your business systems.',
      features: ['Weekly 1-hour sessions', 'Continuous improvement', 'Priority support']
    },
    {
      icon: FileText,
      title: 'One-Time Mapping',
      description: 'Comprehensive process mapping project to establish your core systems.',
      features: ['Full business audit', 'Complete process documentation', 'Implementation roadmap']
    },
    {
      icon: Users,
      title: 'Custom Plans',
      description: 'Tailored consulting packages designed around your specific business needs.',
      features: ['Flexible scheduling', 'Targeted solutions', 'Scalable approach']
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-white to-[#F5F5F5] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#222222] mb-6">
            Turn Your Everyday Work into a Repeatable, Scalable System
          </h1>
          <p className="text-xl text-gray-600">
            Stop reinventing the wheel. Build systems that work consistently, every single time.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#222222] mb-6">
                What We Do
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We work alongside trade and service businesses to map out their current processes, identify bottlenecks, and create clear, documented systems that anyone on your team can follow.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-[#5ED9EB] flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#5ED9EB] bg-opacity-10 rounded-2xl p-8 border border-[#5ED9EB] border-opacity-20">
              <h3 className="text-2xl font-bold text-[#222222] mb-4">
                Why Process Mapping Matters
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Without documented processes, your business relies on individual knowledge and memory. This creates:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Inconsistent service delivery</li>
                <li>• Training difficulties with new staff</li>
                <li>• Bottlenecks when key people are unavailable</li>
                <li>• Scaling challenges as you grow</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Our consulting eliminates these issues by creating repeatable systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
              Consulting Packages
            </h2>
            <p className="text-xl text-gray-600">
              Choose the support level that fits your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-[#5ED9EB] bg-opacity-10 rounded-lg flex items-center justify-center mb-6">
                  <pkg.icon className="h-7 w-7 text-[#5ED9EB]" />
                </div>
                <h3 className="text-2xl font-bold text-[#222222] mb-3">
                  {pkg.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {pkg.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="h-5 w-5 text-[#5ED9EB] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-6">
            Ready to Build Your Systems?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's map out your processes and create the foundation for consistent growth.
          </p>
          <Button onClick={() => onNavigate('contact')}>
            Enquire About Consulting
          </Button>
        </div>
      </section>
    </div>
  );
}
