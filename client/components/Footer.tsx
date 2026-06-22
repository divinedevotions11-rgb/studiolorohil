import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#f5f2ed" }} className="border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Footer content grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          {/* Logo column */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "adobe-caslon-pro, serif" }}>Norm</h3>
            <p className="text-sm text-gray-600">
              Architecture and design studio based in Copenhagen
            </p>
          </div>

          {/* Work column */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 uppercase tracking-wide" style={{ fontFamily: "Euclid, sans-serif" }}>Work</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Architecture
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Design
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Creative
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Videos
                </a>
              </li>
            </ul>
          </div>

          {/* Studio column */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 uppercase tracking-wide" style={{ fontFamily: "Euclid, sans-serif" }}>Studio</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  People
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Newsletter
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://normcph.presscloud.com/digitalshowroom/#/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Press
                </a>
              </li>
            </ul>
          </div>

          {/* Follow column */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 uppercase tracking-wide" style={{ fontFamily: "Euclid, sans-serif" }}>Follow</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://instagram.com/normarchitects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
                >
                  <Instagram size={16} />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
                >
                  <Facebook size={16} />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>© 2026 Norm Architects. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
