import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Calendar } from 'lucide-react';

export function Appointment() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-blue-900/85 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1485808269728-77bb07c059a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmF5ZXIlMjBoYW5kcyUyMHBlYWNlZnVsfGVufDF8fHx8MTc3MDg4MTc0OHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Prayer hands"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            ref={ref}
          >
            <div className="bg-white/10 backdrop-blur-sm w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <Calendar className="text-white" size={40} />
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              Schedule a Meeting with Our Pastors
            </h2>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Our pastoral team is here to support you on your spiritual journey. Whether you have 
              questions about faith, need prayer, or want to discuss becoming a member, we'd love to 
              meet with you.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-10">
              <p className="text-white/80 mb-4 leading-relaxed">
                We offer one-on-one meetings for:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="flex items-center gap-3 text-white">
                  <span className="text-amber-300">•</span>
                  <span>Baptism preparation</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <span className="text-amber-300">•</span>
                  <span>Spiritual guidance</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <span className="text-amber-300">•</span>
                  <span>Marriage counseling</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <span className="text-amber-300">•</span>
                  <span>Prayer requests</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <span className="text-amber-300">•</span>
                  <span>Bible studies</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <span className="text-amber-300">•</span>
                  <span>General questions</span>
                </div>
              </div>
            </div>

            <motion.a
              href="#appointment-form"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-primary px-10 py-5 rounded-full hover:bg-white/90 transition-all duration-200 shadow-2xl hover:shadow-3xl text-lg"
            >
              Make an Appointment
            </motion.a>

            <p className="text-white/70 mt-6 text-sm">
              We typically respond within 24 hours
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
