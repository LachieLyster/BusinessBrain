import { Mail, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#222222] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              Business<span className="text-[#5ED9EB]">Brain</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Systemising businesses — one process at a time.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Mail className="h-4 w-4" />
              <a href="mailto:admin@lyster.co.nz" className="hover:text-[#5ED9EB] transition-colors">
                admin@lyster.co.nz
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#5ED9EB] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#5ED9EB] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} BusinessBrain. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
