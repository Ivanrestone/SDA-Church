import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Clock, MapPin, Navigation } from 'lucide-react';

export function ServiceTimes() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="visit" className="py-24 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Service Times & Location
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Join us for worship every Saturday. We'd love to meet you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Service Times Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Times */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center">
                  <Clock className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl text-primary">Saturdays</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-amber-50 rounded-xl">
                  <span className="text-foreground">Family Worship</span>
                  <span className="text-primary">10:00 AM</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-amber-50 rounded-xl">
                  <span className="text-foreground">Sabbath School</span>
                  <span className="text-primary">11:30 AM</span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center">
                  <MapPin className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl text-primary">Our Address</h3>
              </div>
              <p className="text-lg text-foreground mb-2">345M+4GP</p>
              <p className="text-lg text-foreground mb-6">Malaybalay City, Bukidnon</p>
              <a
                href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31603.408316582405!2d125.11370071772333!3d8.05795068469118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32ff0164ec3dfe01%3A0x6303e9e2a41bd5a7!2sAglayan%20Seventh-Day%20Adventist%20Church!5e0!3m2!1sen!2sph!4v1770970229483!5m2!1sen!2sph%22%20width=%22600%22%20height=%22450%22%20style=%22border:0;%22%20allowfullscreen=%22%22%20loading=%22lazy%22%20referrerpolicy=%22no-referrer-when-downgrade"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Navigation size={18} />
                Get Directions
              </a>
            </div>

            {/* What to Expect */}
            <div className="bg-gradient-to-br from-primary to-primary/90 text-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl mb-4">What to Expect</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-amber-300 mt-1">✓</span>
                  <span>Warm, welcoming atmosphere</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-300 mt-1">✓</span>
                  <span>Inspiring worship and uplifting music</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-300 mt-1">✓</span>
                  <span>Biblical messages that apply to daily life</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-300 mt-1">✓</span>
                  <span>Programs for all ages</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-300 mt-1">✓</span>
                  <span>Come as you are - casual dress is welcome</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-full min-h-[600px]"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl h-full">
              <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d493.80354889285775!2d125.13345311833052!3d8.057709769321887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32ff0164ec3dfe01%3A0x6303e9e2a41bd5a7!2sAglayan%20Seventh-Day%20Adventist%20Church!5e0!3m2!1sen!2sph!4v1771567319282!5m2!1sen!2sph"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '600px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aglayan Church Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
