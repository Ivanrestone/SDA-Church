import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { HandHeart } from 'lucide-react';

export function Serve() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="serve" className="py-24 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/70 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1761666507437-9fb5a6ef7b0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBzZXJ2aW5nJTIwY29tbXVuaXR5JTIwdm9sdW50ZWVyfGVufDF8fHx8MTc3MDg4MTc0OHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="People serving community"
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
              <HandHeart className="text-white" size={40} />
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              Use Your Gifts to Make a Difference
            </h2>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              God has blessed each of us with unique talents and passions. When we use them 
              to serve others, we not only make a difference in our community but also grow 
              closer to Christ and discover the joy of purposeful living.
            </p>

            <p className="text-lg text-white/80 mb-12 leading-relaxed">
              Whether you have a heart for children, a gift for hospitality, skills in music, 
              or a passion for community outreach, there's a place for you to serve at Dallas First SDA.
            </p>

            <motion.a
              href="#get-involved"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-primary px-10 py-5 rounded-full hover:bg-white/90 transition-all duration-200 shadow-2xl hover:shadow-3xl text-lg"
            >
              Get Involved
            </motion.a>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 text-center"
        >
          {[
            { number: 'Everyone', label: 'Can Serve' },
            { number: 'Every', label: 'Gift Matters' },
            { number: 'Every', label: 'Act of Love' },
            { number: 'Makes', label: 'A Difference' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
            >
              <div className="text-3xl text-white mb-2">{stat.number}</div>
              <div className="text-white/80">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
