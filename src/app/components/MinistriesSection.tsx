import { motion } from 'motion/react';
import { Users, Heart, Tent, BookOpen, HandHeart, Music } from 'lucide-react';

export function MinistriesSection() {
  const ministries = [
    {
      icon: Users,
      title: 'Youth Ministry',
      description: 'Empowering the next generation',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Heart,
      title: "Women's Ministry",
      description: 'Fellowship and spiritual growth',
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: Tent,
      title: 'Pathfinders',
      description: 'Adventure and character building',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: BookOpen,
      title: 'Sabbath School',
      description: 'Bible study for all ages',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: HandHeart,
      title: 'Outreach',
      description: 'Serving our community',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: Music,
      title: 'Worship Team',
      description: 'Praising God through music',
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-blue-600 text-sm tracking-widest uppercase mb-4">Get Involved</p>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-800 mb-6">
            Our Ministries
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover where you can use your gifts and talents to serve God and others
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {ministries.map((ministry, index) => (
            <motion.div
              key={ministry.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${ministry.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <ministry.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold mb-2 text-slate-800 group-hover:text-blue-600 transition-colors">
                {ministry.title}
              </h3>
              <p className="text-slate-600">{ministry.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg">
            Find a Ministry
          </button>
        </motion.div>
      </div>
    </section>
  );
}
