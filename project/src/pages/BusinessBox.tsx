import { CheckCircle, FolderOpen, FileText, Shield, TrendingUp, AlertCircle, DollarSign, Briefcase, Key } from 'lucide-react';
import Button from '../components/Button';

interface BusinessBoxProps {
  onNavigate: (page: string) => void;
}

export default function BusinessBox({ onNavigate }: BusinessBoxProps) {
  const included = [
    { icon: FileText, text: 'Job sheets and quote templates' },
    { icon: Shield, text: 'Safety documentation and compliance checklists' },
    { icon: FolderOpen, text: 'Xero accounting setup and templates' },
    { icon: TrendingUp, text: 'Marketing materials and brand assets' },
  ];

  const features = [
    'Folder structure for operations, HR, safety, and financials',
    'Job sheets, pre-start forms, and site diaries',
    'Quote and invoice templates (Xero-ready)',
    'Business Plans and Improvement Logs',
    'Health & Safety (SSSP, toolbox, hazard registers)',
    'HR onboarding and staff files',
    'Process maps and workflows',
    'Marketing and Branding materials'
  ];

  const problems = [
    {
      icon: AlertCircle,
      title: 'Starting from scratch is hard',
      description: 'Getting an excavation business off the ground means more than just owning a digger. Most people waste months trying to build systems from scratch, learning through costly trial and error.'
    },
    {
      icon: TrendingUp,
      title: 'Without structure, businesses struggle',
      description: 'Without organized systems, communication breaks down, costs blow out, and consistency disappears. A lack of structure limits growth and leaves owners stuck working in the business instead of on it.'
    }
  ];

  const benefits = [
    'Saves 100+ hours of setup time',
    'Simple, proven, repeatable systems',
    'Built from real NZ excavation workflows',
    'Start running without stalling on the tricky stuff'
  ];

  const whoItsFor = [
    {
      icon: DollarSign,
      title: 'Tradies and operators ready to go out on their own',
      description: 'Experienced excavation operators looking to start their own business can use the BusinessBrain system to quickly set up and launch their company.'
    },
    {
      icon: Briefcase,
      title: 'Builders and landscapers adding excavation services',
      description: 'Contractors in the construction and landscaping industries can add excavation services to their offerings using the ready-made BusinessBrain system.'
    },
    {
      icon: Key,
      title: 'Entrepreneurs who want a turnkey business model',
      description: 'Aspiring business owners who want to start an excavation company can leverage the complete BusinessBrain system to get their business up and running quickly.'
    }
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Choose your Business-in-a-Box package',
      description: 'Select the BusinessBrain Excavation Business-in-a-Box package that best fits your needs.'
    },
    {
      step: '2',
      title: 'Get instant access to your Google Drive system',
      description: 'Receive immediate access to the pre-built Google Drive folder structure and templates designed for your excavation business.'
    },
    {
      step: '3',
      title: 'Add your business name, logo, and details',
      description: 'Customize the system by adding your company\'s branding and specific information.'
    },
    {
      step: '4',
      title: '(Optional) We complete your full setup for you',
      description: 'For a hands-off approach, we can handle the website, Google Business profile, Xero setup, and optional branding and email domain creation.'
    }
  ];

  const addOns = [
    'Website & domain setup',
    'Google Business profile creation',
    'Xero setup with ready templates',
    'Optional branding and email domain creation'
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-white to-[#F5F5F5] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#222222] mb-6">
            Business-in-a-Box
          </h1>
          <p className="text-2xl text-gray-700 mb-6 font-bold">
            You Found What Works - Now Make It Repeatable
          </p>
          <p className="text-xl text-gray-600 mb-4">
            A complete, turnkey business system built specifically for your industry
          </p>
          <p className="text-lg text-gray-600">
            While our featured example is for excavation companies, <span className="font-bold text-[#5ED9EB]">we can create a Business-in-a-Box model for any industry or company</span>. Your proven processes, systemized and ready to scale.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#5ED9EB] to-[#4EC4D5] rounded-2xl p-8 md:p-12 text-center text-white mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Custom Business-in-a-Box Models for Any Industry
            </h2>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto">
              The excavation model showcased here is just one example. <span className="font-bold">We build custom Business-in-a-Box systems for any trade, service, or business</span>. Whether you're in landscaping, plumbing, construction, consulting, or any other industry — if you've found what works, we can help you make it repeatable.
            </p>
          </div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              Starting a business can be complex — from setting up systems to managing jobs, safety, and finances. <span className="font-semibold">BusinessBrain makes it simple.</span>
            </p>
          </div>
          <div className="bg-[#F5F5F5] rounded-2xl p-8 md:p-12 text-center">
            <p className="text-xl text-gray-700 leading-relaxed">
              A <span className="font-semibold text-[#222222]">Business-in-a-Box</span> is a complete, ready-to-use system that gives you every process, document, and structure needed to run a professional business from day one. Every folder, checklist, and workflow is already built and tested, so you can skip the trial and error and focus on getting results.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#222222] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            The Problem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {problems.map((problem, index) => (
              <div key={index} className="bg-white bg-opacity-5 p-8 rounded-xl backdrop-blur-sm">
                <div className="w-14 h-14 bg-[#5ED9EB] bg-opacity-20 rounded-lg flex items-center justify-center mb-6">
                  <problem.icon className="h-7 w-7 text-[#5ED9EB]" />
                </div>
                <h3 className="text-xl font-bold mb-4">{problem.title}</h3>
                <p className="text-gray-300 leading-relaxed">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
              The Solution: BusinessBrain's Business-in-a-Box Model
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete Google Drive business structure designed for excavation. Pre-built templates, checklists, and process maps. Launch ready, editable, and easy to use.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            <div className="bg-[#5ED9EB] bg-opacity-5 p-8 rounded-2xl border-2 border-[#5ED9EB] border-opacity-20">
              <h3 className="text-2xl font-bold text-[#222222] mb-6">
                What's Included
              </h3>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-[#5ED9EB] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#222222] mb-6">
                Why BusinessBrain
              </h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <CheckCircle className="h-6 w-6 text-[#5ED9EB] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-[#F5F5F5] rounded-xl">
                <p className="text-gray-700 italic text-lg leading-relaxed">
                  "If your business depends on you, you don't own a business—you have a job. And it's the worst job in the world because you're working for a lunatic!"
                </p>
                <p className="text-[#222222] font-semibold mt-4">— Michael E. Gerber, The E-Myth Revisited</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Get started in four simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm relative">
                <div className="w-12 h-12 bg-[#5ED9EB] rounded-full flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">{step.step}</span>
                </div>
                <h3 className="text-lg font-bold text-[#222222] mb-3 pr-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
              Who It's For
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The BusinessBrain Excavation Business-in-a-Box caters to a variety of users, from experienced excavation operators to construction and landscaping professionals, as well as entrepreneurs seeking a turnkey solution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whoItsFor.map((audience, index) => (
              <div key={index} className="bg-[#F5F5F5] p-8 rounded-xl text-center">
                <div className="w-16 h-16 bg-[#5ED9EB] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <audience.icon className="h-8 w-8 text-[#5ED9EB]" />
                </div>
                <h3 className="text-xl font-bold text-[#222222] mb-4">
                  {audience.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
              Add-On Options
            </h2>
            <p className="text-xl text-gray-600">
              If you want extended help with setting up your business, we are able to offer these as extras
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addOn, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="w-12 h-12 bg-[#5ED9EB] bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-[#5ED9EB]" />
                </div>
                <p className="text-gray-700 font-medium">{addOn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-6">
            Take the Next Step
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Request the full BusinessBrain Excavation Business-in-a-Box information pack to see how you can launch your own excavation company with a proven, ready-to-use system.
          </p>
          <Button onClick={() => onNavigate('contact')}>
            Get the Info Pack
          </Button>
        </div>
      </section>
    </div>
  );
}
