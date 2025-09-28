import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { name: "Pool Design", href: "#services" },
      { name: "Pool Construction", href: "#services" },
      { name: "Landscaping", href: "#services" },
      { name: "Pool Maintenance", href: "#services" },
      { name: "Renovation", href: "#services" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Portfolio", href: "#portfolio" },
      { name: "Testimonials", href: "#testimonials" },
      { name: "Careers", href: "#careers" },
      { name: "Blog", href: "#blog" },
    ],
    support: [
      { name: "Contact Us", href: "#contact" },
      { name: "FAQ", href: "#faq" },
      { name: "Warranty", href: "#warranty" },
      { name: "Maintenance Guide", href: "#guide" },
      { name: "Emergency Service", href: "#emergency" },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo.png"
              alt="Poolscapes India"
              width={200}
              height={50}
              className="h-12 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-background/80 mb-6 leading-relaxed">
              Creating luxury pool experiences that transform outdoor spaces into personal paradises. Your dream pool
              awaits.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm text-background/80">
                  Thayyil Building Mini Nagar, Kalikalkunnu Elinjipra P.O, Chalakkudy, Thrissur, Kerala - 680721
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm text-background/80">+91 9895 706 799</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm text-background/80">poolscapesindia@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6 text-background">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6 text-background">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6 text-background">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links & Newsletter */}
        <div className="border-t border-background/20 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-6">
              <span className="text-background/80 font-medium">Follow Us:</span>
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors duration-300 group"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-4 w-4 text-background/80 group-hover:text-white" />
                  </Link>
                )
              })}
            </div>

            {/* Newsletter */}
            <div className="flex items-center space-x-4">
              <span className="text-background/80 font-medium">Stay Updated:</span>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2 rounded-l-lg bg-background/10 border border-background/20 text-background placeholder-background/60 focus:outline-none focus:border-primary"
                />
                <button className="px-6 py-2 rounded-r-lg gradient-primary text-white hover:scale-105 transition-transform duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-background/60 text-sm">© {currentYear} Poolscapes India. All rights reserved.</p>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="#privacy" className="text-background/60 hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#terms" className="text-background/60 hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="#sitemap" className="text-background/60 hover:text-primary transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
