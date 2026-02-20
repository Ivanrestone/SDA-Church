import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Users, RefreshCw, Mail } from 'lucide-react';

export function Membership() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const options = [
    {
      icon: Users,
      title: 'Baptism',
      description: 'Begin your journey of faith through baptism',
    },
    {
      icon: RefreshCw,
      title: 'Transfer Membership',
      description: 'Transfer from another Seventh-day Adventist church',
    },
    {
      icon: Mail,
      title: 'Contact Pastors',
      description: 'Connect with our pastoral team for guidance',
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary via-transparent to-accent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
          className="max-w-5xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary mb-6">
            Take the Next Step in Your Faith Journey
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Becoming a member of Dallas First SDA means joining a family committed to growing 
            together in Christ and serving our community with love and compassion.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {options.map((option, index) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-amber-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <option.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl text-primary mb-3">{option.title}</h3>
                <p className="text-muted-foreground">{option.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <a
              href="#contact"
              className="inline-block bg-primary text-white px-10 py-5 rounded-full hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 text-lg"
            >
              Contact Us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 bg-primary/5 rounded-xl p-8"
          >
            <p className="text-lg text-primary italic font-serif">
              "For we are God's handiwork, created in Christ Jesus to do good works, 
              which God prepared in advance for us to do."
            </p>
            <p className="text-muted-foreground mt-2">- Ephesians 2:10</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
