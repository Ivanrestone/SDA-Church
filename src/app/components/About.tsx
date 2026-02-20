import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";

function AnimatedCounter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white to-[#e8f0f7]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1638866413606-e070e7defe21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjB3b3JzaGlwJTIwcGVvcGxlJTIwZGl2ZXJzZSUyMGNvbW11bml0eXxlbnwxfHx8fDE3NzA4ODE0NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Church Community"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#d4a574] text-white p-8 rounded-xl shadow-xl">
              <p className="text-4xl mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Est. 1950
              </p>
              <p className="text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                Years of Service
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl text-[#1e3a5f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              We Are Called to Love Aglayan and to Love First
            </h2>
            <p className="text-[#1a2332] mb-6 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              At Aglayan First Seventh-day Adventist Church, we believe in the power of community, 
              faith, and service. Our mission is to share God's love through worship, education, 
              and outreach while fostering a welcoming environment for all.
            </p>
            <p className="text-[#5f6c7d] mb-8 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              As part of the global Seventh-day Adventist Church, we're committed to spiritual 
              growth, health, education, and making a positive impact in our community and beyond.
            </p>

            {/* Animated Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <motion.p
                  className="text-3xl md:text-4xl text-[#d4a574] mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <AnimatedCounter end={22} />M+
                </motion.p>
                <p className="text-[#5f6c7d] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Members
                </p>
              </div>
              <div className="text-center">
                <motion.p
                  className="text-3xl md:text-4xl text-[#d4a574] mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <AnimatedCounter end={100} />K+
                </motion.p>
                <p className="text-[#5f6c7d] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Churches
                </p>
              </div>
              <div className="text-center">
                <motion.p
                  className="text-3xl md:text-4xl text-[#d4a574] mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <AnimatedCounter end={10} />K+
                </motion.p>
                <p className="text-[#5f6c7d] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Schools
                </p>
              </div>
            </div>

            <button className="bg-[#1e3a5f] hover:bg-[#2d5080] text-white px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-xl" style={{ fontFamily: "'Inter', sans-serif" }}>
              Learn More About Us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
