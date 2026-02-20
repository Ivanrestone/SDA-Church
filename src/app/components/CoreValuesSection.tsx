import { motion } from 'motion/react';
import { Heart, Users, HandHeart, Shield, Sparkles, Globe, Sun } from 'lucide-react';

export function CoreValuesSection() {
  const values = [
    {
      icon: Heart,
      title: 'Faith',
      description: 'Centered on Christ and His Word',
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'United as a church family',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: HandHeart,
      title: 'Service',
      description: 'Serving God and others with love',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Living truthfully and authentically',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Sparkles,
      title: 'Spiritual Growth',
      description: 'Growing deeper in our faith journey',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Globe,
      title: 'Diversity',
      description: 'Celebrating all of God's children',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: Sun,
      title: 'Hope',
      description: 'Living with eternal perspective',
      color: 'from-yellow-500 to-orange-600',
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
          <p className="text-blue-600 text-sm tracking-widest uppercase mb-4">
            What We Stand For
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-800 mb-6">
            Our Core Values
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            These values guide everything we do as a church community
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 text-center hover:shadow-xl transition-all cursor-pointer group"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-2xl transition-shadow`}
              >
                <value.icon className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{value.title}</h3>
              <p className="text-sm text-slate-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
