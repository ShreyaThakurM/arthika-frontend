import { Link } from 'react-router';
import { Award, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 to-pink-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Award className="h-8 w-8" />
              <span className="font-bold text-2xl">Arthika</span>
            </Link>
            <p className="text-purple-200 text-sm">
              Empowering rural women through financial literacy and government schemes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-purple-200 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/financial-literacy" className="text-purple-200 hover:text-white transition-colors">
                  Financial Literacy
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-purple-200 hover:text-white transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/schemes" className="text-purple-200 hover:text-white transition-colors">
                  All Schemes
                </Link>
              </li>
            </ul>
          </div>

          {/* Scheme Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Scheme Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/schemes?category=education" className="text-purple-200 hover:text-white transition-colors">
                  Education Schemes
                </Link>
              </li>
              <li>
                <Link to="/schemes?category=loans" className="text-purple-200 hover:text-white transition-colors">
                  Loan Schemes
                </Link>
              </li>
              <li>
                <Link to="/schemes?category=healthcare" className="text-purple-200 hover:text-white transition-colors">
                  Healthcare Schemes
                </Link>
              </li>
              <li>
                <Link to="/schemes?type=tamilnadu" className="text-purple-200 hover:text-white transition-colors">
                  Tamil Nadu Schemes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Get Help</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-purple-200 text-sm">
                <Phone className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-white">Helpline</div>
                  <div>1800-XXX-XXXX (Toll Free)</div>
                </div>
              </li>
              <li className="flex items-start gap-2 text-purple-200 text-sm">
                <Mail className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-white">Email</div>
                  <div>support@arthika.gov.in</div>
                </div>
              </li>
              <li className="flex items-start gap-2 text-purple-200 text-sm">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-white">Visit</div>
                  <div>Your nearest CSC or Gram Panchayat</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-purple-200 text-sm text-center md:text-left">
            © 2025 Arthika - Financial Literacy for Rural Women. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-purple-200">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center">
          <p className="text-purple-300 text-xs">
            Disclaimer: This website provides information about government schemes. Please verify details on official government websites before applying.
          </p>
        </div>
      </div>
    </footer>
  );
}
