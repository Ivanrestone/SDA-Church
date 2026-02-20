import { motion } from 'motion/react';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Send } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = {
    about: [
      { name: 'Our Mission', href: '#mission' },
      { name: 'Beliefs', href: '#beliefs' },
      { name: 'Leadership', href: '#leadership' },
      { name: 'History', href: '#history' },
    ],
    connect: [
      { name: 'Ministries', href: '#ministries' },
      { name: 'Events', href: '#events' },
      { name: 'Get Involved', href: '#serve' },
      { name: 'Bible Studies', href: '#study' },
    ],
    resources: [
      { name: 'Sabbath School', href: '#sabbath-school' },
      { name: 'Online Sermons', href: '#sermons' },
      { name: 'Prayer Requests', href: '#prayer' },
      { name: 'Publications', href: '#publications' },
    ],
  };

  return (
    <footer id="contact" className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pt-20 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="mb-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 text-center"
          >
            <h3 className="text-3xl font-serif mb-4">Stay Connected</h3>
            <p className="text-white/80 mb-6">
              Subscribe to our newsletter for updates, events, and encouragement
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                <Send size={20} />
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Church Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-serif mb-6">Dallas First SDA</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              A place to grow, serve, and connect in Christ. Join us every Saturday as we worship 
              together and strengthen our faith community.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-amber-400" />
                <span className="text-white/80">4009 N. Central Expressway<br />Dallas, TX 75204</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-amber-400" />
                <span className="text-white/80">(214) 555-0123</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-amber-400" />
                <span className="text-white/80">info@dallasfirstsda.org</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-4">
              <a 
                href="#facebook" 
                className="bg-white/10 hover:bg-white/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#instagram" 
                className="bg-white/10 hover:bg-white/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#youtube" 
                className="bg-white/10 hover:bg-white/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* About Links */}
          <div>
            <h4 className="text-lg mb-6">About</h4>
            <ul className="space-y-3">
              {navigation.about.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-white/80 hover:text-amber-400 transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div>
            <h4 className="text-lg mb-6">Connect</h4>
            <ul className="space-y-3">
              {navigation.connect.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-white/80 hover:text-amber-400 transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-lg mb-6">Resources</h4>
            <ul className="space-y-3">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-white/80 hover:text-amber-400 transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service Times */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="text-center">
            <h4 className="text-lg mb-4">Service Times</h4>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="text-amber-400">Saturdays</span>
                <span className="mx-3">|</span>
                <span>Family Worship: 10:00 AM</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="text-amber-400">Saturdays</span>
                <span className="mx-3">|</span>
                <span>Sabbath School: 11:30 AM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scripture */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-lg italic font-serif text-white/90 mb-2">
              "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."
            </p>
            <p className="text-white/60 text-sm">- John 3:16</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center text-white/60 text-sm">
          <p>© {currentYear} Dallas First Seventh-day Adventist Church. All rights reserved.</p>
          <p className="mt-2">
            Part of the worldwide Seventh-day Adventist Church family
          </p>
        </div>
      </div>
    </footer>
  );
}
