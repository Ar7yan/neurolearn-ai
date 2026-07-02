import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle, Code2, Briefcase, Play } from 'lucide-react';

const FOOTER_LINKS = {
  Product: ['Explore Courses', 'AI Tutor', 'Learning Paths', 'Pricing'],
  Company: ['About Us', 'Careers', 'Blog', 'Press'],
  Resources: ['Help Center', 'Community', 'Documentation', 'API'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const SOCIALS = [
  { icon: MessageCircle, href: '#' },
  { icon: Code2, href: '#' },
  { icon: Briefcase, href: '#' },
  { icon: Play, href: '#' },
];
const Footer = () => {
  return (
    <footer className="relative border-t border-white/5 bg-[#0B1120] pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text font-[Space_Grotesk]">
                NeuroLearn
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mb-6">
              The AI-first learning platform built for the next generation of
              builders, engineers, and creators.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white hover:border-violet-500/40 transition-colors"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-400 hover:text-violet-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} NeuroLearn AI. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Built with AI-first engineering practices.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;