import { Link } from 'react-router-dom';
import { HeartPulse, MapPin, PhoneCall, Clock, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-300 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-medical-blue p-2 rounded-lg text-white">
                <HeartPulse size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-white text-lg leading-tight">
                  Liberty
                </span>
                <span className="text-[10px] text-slate-400 font-medium leading-tight tracking-wider uppercase">
                  Maternity & Nursing Home
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 mt-4 max-w-sm">
              Compassionate, trustworthy, and professional healthcare services for mothers, children, and families in Embu.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-teal-accent transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-teal-accent transition-colors">Our Services</Link></li>
              <li><Link to="/gallery" className="hover:text-teal-accent transition-colors">Facility Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-teal-accent transition-colors">Contact Us</Link></li>
              <li><Link to="/appointment" className="hover:text-teal-accent transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-teal-accent"></span> Maternity Care</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-teal-accent"></span> Antenatal & Postnatal</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-teal-accent"></span> General Nursing</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-teal-accent"></span> Outpatient Services</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-teal-accent"></span> Pediatric Care</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-accent shrink-0 mt-0.5" />
                <span>Ruguru-Ngandori, <br/>Off Embu–Meru Highway,<br/>Embu, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneCall size={18} className="text-teal-accent shrink-0" />
                <a href="tel:+254682231041" className="hover:text-white transition-colors">+254 68 2231041</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-teal-accent shrink-0" />
                <span>24/7 Emergency Services</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} Liberty Maternity & Nursing Home. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
             <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
             <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
