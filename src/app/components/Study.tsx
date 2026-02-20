import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { BookOpen, Users } from 'lucide-react';

export function Study() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="study" className="py-24 bg-gradient-to-br from-blue-50 via-amber-50 to-blue-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            ref={ref}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
              Explore Bible Studies
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Deepen your faith and understanding through our comprehensive Bible study programs. 
              Whether you're new to Scripture or seeking advanced study, we have resources and 
              community groups ready to support your spiritual journey.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Join others in discovering the timeless wisdom and transformative power of God's Word. 
              Our studies are designed to be engaging, thought-provoking, and applicable to daily life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#study-more"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <BookOpen size={20} />
                Read More
              </motion.a>
              <motion.a
                href="#study-join"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-full hover:bg-primary hover:text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <Users size={20} />
                Join a Study Group
              </motion.a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1703292227601-d57b5b845c14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVuJTIwYmlibGUlMjB3YXJtJTIwbGlnaHR8ZW58MXx8fHwxNzcwODgwODM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Open Bible with warm lighting"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
              
              {/* Floating quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-xl"
              >
                <p className="text-primary italic font-serif text-lg">
                  "Your word is a lamp for my feet, a light on my path."
                </p>
                <p className="text-muted-foreground text-sm mt-2">- Psalm 119:105</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
