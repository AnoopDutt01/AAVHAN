import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-display text-primary mb-4">AAVHAN 2025</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Where Passion Meets Glory. Join us for the ultimate college sports & cultural extravaganza.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About</Link></li>
              <li><Link to="/events" className="text-muted-foreground hover:text-primary transition-colors text-sm">Events</Link></li>
              <li><Link to="/schedule" className="text-muted-foreground hover:text-primary transition-colors text-sm">Schedule</Link></li>
              <li><Link to="/registration" className="text-muted-foreground hover:text-primary transition-colors text-sm">Registration</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Mail size={16} className="text-primary" />
                <span>info@aavhan2025.com</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Phone size={16} className="text-primary" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin size={16} className="text-primary" />
                <span>College Campus</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-display text-foreground mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-all hover-glow">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-all hover-glow">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-all hover-glow">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-all hover-glow">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; 2025 AAVHAN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
