const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Works", href: "#works" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-charcoal text-cream py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          <div className="md:col-span-2">
            <span className="font-serif text-sm tracking-[0.25em] uppercase text-cream/90 block mb-5">
              Aura Elevate
            </span>
            <p className="text-xs text-cream/45 leading-[1.85] max-w-sm">
              A luxury interior styling studio creating spaces of enduring
              beauty, refined proportion, and quiet elegance.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-cream/50 mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs text-cream/45 hover:text-cream/75 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="careers">
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-cream/50 mb-5">
              Contact
            </h4>
            <address className="not-italic space-y-2">
              <p className="text-xs text-cream/45">Ayat, AA</p>
              <p className="text-xs text-cream/45 pt-3">hello@auraElevate.com</p>
              <p className="text-xs text-cream/45">+251 955-01-00-47</p>
            </address>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-cream/30 tracking-wide">
            &copy; 2026 Aura Elevate. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Instagram", "Pinterest", "Houzz"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[11px] text-cream/35 hover:text-cream/65 transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
