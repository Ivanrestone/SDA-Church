import { motion } from 'motion/react';
import { Globe, Users, Heart, BookOpen } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export function SDAGlobalSection() {
  const globalStats = [
    { icon: Users, value: 22, suffix: 'M', label: 'Members', color: 'text-blue-600' },
    { icon: Heart, value: 100, suffix: 'K', label: 'Churches', color: 'text-amber-600' },
    { icon: BookOpen, value: 10, suffix: 'K', label: 'Schools & Hospitals', color: 'text-indigo-600' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Globe className="w-10 h-10 text-white" />
          </div>
          
          <p className="text-blue-600 text-sm tracking-widest uppercase mb-4">
            Part of Something Bigger
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-800 mb-6">
            The Seventh-day Adventist Church Worldwide
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We are part of a global family of believers united by our love for Jesus Christ and 
            our commitment to sharing His message of hope, healing, and salvation. From urban 
            centers to remote villages, Adventists around the world are making a difference through 
            healthcare, education, humanitarian aid, and spiritual ministry.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {globalStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-2xl transition-all"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${
                stat.color === 'text-blue-600' ? 'from-blue-500 to-blue-600' :
                stat.color === 'text-amber-600' ? 'from-amber-500 to-amber-600' :
                'from-indigo-500 to-indigo-600'
              } flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              
              <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                +<AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center mt-12"
        >
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-lg">
            Learn More About Adventists
          </button>
        </motion.div>
      </div>
    </section>
  );
}
