import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

export function Mission() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="mission" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            ref={ref}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
           
            <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
           🌿We Are Called to Love Malaybalay and Serve Bukidnon
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            At Aglayan Seventh-day Adventist Church, our mission is to reflect Christ’s love in everything 
            we do. We are committed to serving the community of Malaybalay and the province of Bukidnon by nurturing faith, strengthening families, and sharing the everlasting gospel.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
             Our vision is to be a beacon of hope in Aglayan — a church where everyone can experience the transforming power of God’s love, 
             grow spiritually, and discover their purpose in Christ.
            </p>

            {/* Animated Counters */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <Counter value={22} suffix="M" label="Members" inView={inView} />
              <Counter value={100} suffix="K" label="Churches" inView={inView} />
              <Counter value={10} suffix="K" label="Schools & Hospitals" inView={inView} />
            </div>

            <p className="text-sm text-muted-foreground italic">
              Part of a global movement sharing Christ's love worldwide
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix, label, inView }: { value: number; suffix: string; label: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl text-primary mb-1">
        +{count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
