import { motion } from 'motion/react';
import { AnimatedCounter } from './AnimatedCounter';

interface AboutSectionProps {
  churchImage: string;
}

export function AboutSection({ churchImage }: AboutSectionProps) {
  const stats = [
    { value: 22, suffix: 'M', label: 'Members Worldwide' },
    { value: 100, suffix: 'K', label: 'Churches' },
    { value: 10, suffix: 'K', label: 'Schools & Hospitals' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={churchImage}
                alt="Church interior"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-400 rounded-full opacity-20 blur-3xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-amber-600 text-sm tracking-widest uppercase mb-4">Our Mission</p>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-800 mb-6">
              We Are Called to Love Dallas and to Love First
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              At Dallas First SDA Church, we are more than a congregation – we are a family united 
              by faith, hope, and love. Our mission is to share the everlasting gospel of Jesus Christ, 
              minister to our community, and prepare hearts for His soon return.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We believe in the power of community, the strength of faith, and the transformative 
              love of Christ. Join us as we grow together, serve together, and worship together.
            </p>

            {/* Animated Statistics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                    +<AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
