import Link from 'next/link';

export default function Footer() {
  const footerLinks = [
    { href: '#home', label: 'Home' },
    { href: '#founder', label: 'Our Founder' },
    { href: '#education', label: 'Educational Support' },
    { href: '#impact', label: 'Emevor Impact' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/donate', label: 'Donate' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-3">J.I. Emerhana Foundation</h3>
            <p className="text-sm opacity-90 leading-relaxed">
              Cultivating Ethical Leadership from the Heart of Delta State. Empowering the next generation through education and mentorship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-secondary">Quick Links</h4>
            <nav className="space-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm opacity-80 hover:text-secondary transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-secondary">Contact Us</h4>
            <div className="space-y-2 text-sm opacity-90">
              <p>Emevor, Isoko North LGA</p>
              <p>Delta State, Nigeria</p>
              <p className="pt-2">
                <a href="mailto:info@jiemerhana.org" className="hover:text-secondary transition-colors">
                  info@jiemerhana.org
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/20 text-center text-sm opacity-75">
          <p>&copy; {new Date().getFullYear()} J.I. Emerhana Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}