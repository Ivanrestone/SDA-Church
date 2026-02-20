import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Cross, Users, HandHeart, Shield, Sparkles, Globe, Heart, Sun } from 'lucide-react';

export function CoreValues() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Cross,
      title: 'Faith',
      description: 'Rooted in Christ and His Word',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Connected in love and fellowship',
    },
    {
      icon: HandHeart,
      title: 'Service',
      description: 'Serving others with compassion',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Living with honesty and truth',
    },
    {
      icon: Sparkles,
      title: 'Spiritual Growth',
      description: 'Growing deeper in relationship with God',
    },
    {
      icon: Globe,
      title: 'Diversity',
      description: 'Celebrating unity in Christ',
    },
    {
      icon: Heart,
      title: 'Hope',
      description: 'Anchored in Christ\'s promises',
    },
    {
      icon: Sun,
      title: 'Joy',
      description: 'Finding delight in God\'s presence',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-amber-50 via-blue-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Our Core Values
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            These values guide everything we do as a church community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center h-full flex flex-col items-center justify-center border border-border/50">
                <motion.div
                  whileHover={{ 
                    rotate: [0, -10, 10, -10, 0],
                    scale: 1.1 
                  }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-br from-primary/10 to-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-primary group-hover:to-accent transition-all duration-300"
                >
                  <value.icon className="text-primary group-hover:text-white transition-colors duration-300" size={36} />
                </motion.div>
                <h3 className="text-2xl text-primary mb-3 group-hover:text-primary transition-colors">
                  {value.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-16 bg-white rounded-2xl p-10 shadow-lg max-w-4xl mx-auto"
        >
          <p className="text-2xl text-primary italic font-serif mb-4">
            "Let us hold unswervingly to the hope we profess, for he who promised is faithful."
          </p>
          <p className="text-muted-foreground">- Hebrews 10:23</p>
        </motion.div>
      </div>
    </section>
  );
}