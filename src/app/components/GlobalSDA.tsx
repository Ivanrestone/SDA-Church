import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import { Globe, Users, School, Heart } from 'lucide-react';

export function GlobalSDA() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center mb-16"
        >
          <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Globe className="text-primary" size={40} />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Part of a Global Mission
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            The Seventh-day Adventist Church is a global Christian denomination known for its 
            emphasis on the imminent Second Coming of Jesus Christ, observance of the seventh-day 
            Sabbath, and commitment to education, healthcare, and humanitarian work worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatCard
            icon={Users}
            value={22}
            suffix="M+"
            label="Members Worldwide"
            color="primary"
            inView={inView}
          />
          <StatCard
            icon={Globe}
            value={100}
            suffix="K+"
            label="Churches Globally"
            color="accent"
            inView={inView}
          />
          <StatCard
            icon={School}
            value={9}
            suffix="K+"
            label="Schools & Universities"
            color="primary"
            inView={inView}
          />
          <StatCard
            icon={Heart}
            value={1}
            suffix="K+"
            label="Hospitals & Clinics"
            color="accent"
            inView={inView}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-br from-blue-50 to-amber-50 rounded-2xl p-12"
        >
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-serif text-primary mb-6 text-center">Our Global Mission</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-center">
              We are committed to sharing God's love and hope with the world through:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl text-primary mb-3">Education</h4>
                <p className="text-muted-foreground">
                  Operating thousands of schools and universities worldwide, providing quality 
                  Christian education that develops mind, body, and spirit.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl text-primary mb-3">Healthcare</h4>
                <p className="text-muted-foreground">
                  Running hospitals and clinics globally, offering compassionate care and promoting 
                  healthful living through prevention and wellness.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl text-primary mb-3">Humanitarian Aid</h4>
                <p className="text-muted-foreground">
                  Providing disaster relief, community development, and assistance to those in need 
                  through ADRA (Adventist Development and Relief Agency).
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl text-primary mb-3">Evangelism</h4>
                <p className="text-muted-foreground">
                  Sharing the gospel message through media, literature, and personal ministry in 
                  over 200 countries and territories.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ 
  icon: Icon, 
  value, 
  suffix, 
  label, 
  color, 
  inView 
}: { 
  icon: any; 
  value: number; 
  suffix: string; 
  label: string; 
  color: string; 
  inView: boolean;
}) {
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
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
    >
      <div className={`bg-${color}/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
        <Icon className={`text-${color}`} size={32} />
      </div>
      <div className={`text-4xl text-${color} mb-2`}>
        {count}{suffix}
      </div>
      <div className="text-muted-foreground">{label}</div>
    </motion.div>
  );
}
