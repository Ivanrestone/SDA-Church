import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Clock, MapPin, Wifi } from 'lucide-react';

export function QuickInfo() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const cards = [
    {
      icon: Clock,
      title: 'Service Time',
      subtitle: 'Saturdays',
      details: ['Family Worship - 10:00 AM', 'Sabbath School - 11:30 AM'],
    },
    {
      icon: MapPin,
      title: 'Location',
      subtitle: 'Visit Us',
      details: ['4009 N. Central Expressway', 'Dallas, Texas 75204'],
    },
    {
      icon: Wifi,
      title: 'Watch Us Live',
      subtitle: 'Online Streaming',
      details: ['Join us from anywhere', 'Every Saturday'],
    },
  ];

  return (
    <section className="py-16 bg-background relative -mt-20 z-30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-border relative overflow-hidden"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <card.icon className="text-primary group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 className="text-2xl mb-2 text-primary">{card.title}</h3>
                <p className="text-muted-foreground mb-4">{card.subtitle}</p>
                <div className="space-y-1">
                  {card.details.map((detail, idx) => (
                    <p key={idx} className="text-foreground">{detail}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
