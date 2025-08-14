import { Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS_INFO, SERVICE_AREAS } from "@/lib/constants";

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = element.offsetTop - 80;
      window.scrollTo({
        top: offset,
        behavior: "smooth",
      });
    }
  };

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="bg-forest-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4" data-testid="text-company-name">
              {BUSINESS_INFO.name}
            </h3>
            <p className="text-gray-300 mb-4" data-testid="text-company-description">
              Premium event rentals serving the Austin metro area. Transform your special moments into unforgettable memories.
            </p>
            <div className="space-y-2">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-3" />
                <a 
                  href={`tel:${BUSINESS_INFO.phone.replace(/\D/g, '')}`}
                  className="hover:text-gold-light transition-colors duration-200"
                  data-testid="link-phone"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-3" />
                <a 
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-gold-light transition-colors duration-200"
                  data-testid="link-email"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-quick-links">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                    data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-service-areas">
              Service Areas
            </h4>
            <ul className="space-y-2 text-gray-300">
              {SERVICE_AREAS.slice(0, 6).map((area) => (
                <li key={area} data-testid={`text-service-area-${area.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                  {area}
                </li>
              ))}
              <li className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span data-testid="text-radius">50-mile radius</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm" data-testid="text-copyright">
              &copy; 2024 {BUSINESS_INFO.name}. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button className="text-gray-300 hover:text-white transition-colors duration-200 text-sm" data-testid="link-privacy-policy">
                Privacy Policy
              </button>
              <button className="text-gray-300 hover:text-white transition-colors duration-200 text-sm" data-testid="link-terms-of-service">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
