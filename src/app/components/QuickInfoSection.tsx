import { motion } from 'motion/react';
import { Clock, MapPin, Video } from 'lucide-react';

export function QuickInfoSection() {
  const cards = [
    {
      icon: Clock,
      title: 'Service Time',
      content: 'Saturdays at 10:00 AM',
      subContent: 'Sabbath School at 11:30 AM',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: MapPin,
      title: 'Location',
      content: '345M+4GP',
      subContent: ' Malaybalay City, Bukidnon',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: Video,
      title: 'Watch Us Live',
      content: 'Stream Every Saturday',
      subContent: 'Join us online',
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  return (
    <section className="relative -mt-20 z-30 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Gradient Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="relative">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold mb-2 text-slate-800">{card.title}</h3>
                <p className="text-base text-slate-700 mb-1">{card.content}</p>
                <p className="text-sm text-slate-500">{card.subContent}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
