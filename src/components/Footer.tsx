import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-10">
          <div>
            <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6">
              n8n Themes.
            </h2>
            <p className="text-gray-400 max-w-md text-lg">
              Automate your life with 7000+ templates. <br />
              One payment, lifetime access.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <h4 className="font-semibold text-white mb-6 uppercase tracking-widest text-sm">Product</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-6 uppercase tracking-widest text-sm">Legal</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© 2025 n8n Templates. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span>Built for Builders</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
