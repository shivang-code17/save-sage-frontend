import Link from "next/link"
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react"

const footerLinks = {
  shop: [
    { href: "/shop", label: "All Products" },
    { href: "/shop?category=powders", label: "Spice Powders" },
    { href: "/shop?category=whole", label: "Whole Spices" },
    { href: "/shop?category=blends", label: "Spice Blends" },
  ],
  company: [
    { href: "/our-story", label: "Our Story" },
    { href: "/sourcing", label: "Sourcing" },
    { href: "/sustainability", label: "Sustainability" },
    { href: "/blog", label: "Blog" },
  ],
  support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/faq", label: "FAQs" },
    { href: "/shipping", label: "Shipping Info" },
    { href: "/returns", label: "Returns" },
  ],
}

const socialLinks = [
  { href: "https://instagram.com", label: "Instagram", icon: Instagram },
  { href: "https://facebook.com", label: "Facebook", icon: Facebook },
  { href: "https://twitter.com", label: "Twitter", icon: Twitter },
]

export function Footer() {
  return (
    <footer className="bg-spice-dark text-spice-cream">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link 
              href="/" 
              className="font-serif text-3xl font-semibold tracking-widest text-spice-cream"
            >
              ROOTED
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-spice-cream/70">
              Bringing the authentic flavors of India to your kitchen. 
              Our spices are ethically sourced directly from family farms, 
              ensuring purity and supporting sustainable agriculture.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 flex flex-col gap-3">
              <a 
                href="mailto:hello@rootedspices.com" 
                className="flex items-center gap-2 text-sm text-spice-cream/70 transition-colors hover:text-spice-turmeric"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                hello@rootedspices.com
              </a>
              <a 
                href="tel:+911234567890" 
                className="flex items-center gap-2 text-sm text-spice-cream/70 transition-colors hover:text-spice-turmeric"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                +91 123 456 7890
              </a>
              <span className="flex items-center gap-2 text-sm text-spice-cream/70">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                Mumbai, India
              </span>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-spice-cream/20 text-spice-cream/70 transition-all hover:border-spice-turmeric hover:bg-spice-turmeric hover:text-spice-dark"
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-spice-turmeric">
              Shop
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-spice-cream/70 transition-colors hover:text-spice-turmeric"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-spice-turmeric">
              Company
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-spice-cream/70 transition-colors hover:text-spice-turmeric"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-spice-turmeric">
              Support
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-spice-cream/70 transition-colors hover:text-spice-turmeric"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        </div>

      {/* Bottom Bar */}
      <div className="border-t border-spice-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-6 md:flex-row md:justify-between">
          <p className="text-xs text-spice-cream/50">
            {new Date().getFullYear()} Rooted Spices. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-spice-cream/50 transition-colors hover:text-spice-turmeric"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-spice-cream/50 transition-colors hover:text-spice-turmeric"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
