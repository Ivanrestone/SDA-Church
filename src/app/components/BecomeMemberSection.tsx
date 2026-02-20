import { motion } from 'motion/react';
import { Droplets, UserPlus, Phone } from 'lucide-react';

export function BecomeMemberSection() {
  const options = [
    {
      icon: Droplets,
      title: 'Baptism',
      description: 'Take your first step of faith and publicly declare your commitment to Christ',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: UserPlus,
      title: 'Transfer Membership',
      description: 'Join our church family if you are already a Seventh-day Adventist member',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: Phone,
      title: 'Contact Pastors',
      description: 'Have questions? Our pastoral team is here to guide you on your journey',
      color: 'from-amber-500 to-amber-600',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-blue-900 via-slate-900 to-blue-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500 rounded-full opacity-10 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-4">
            Join Our Family
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Take the Next Step in Your Faith Journey
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Whether you're exploring faith for the first time or ready to make Aglayan First 
            your church home, we're here to walk with you every step of the way.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {options.map((option, index) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-all"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${option.color} flex items-center justify-center mb-6 shadow-xl`}>
                <option.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-semibold text-white mb-4">{option.title}</h3>
              <p className="text-gray-300 leading-relaxed">{option.description}</p>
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
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-12 py-4 rounded-lg font-medium transition-all transform hover:scale-105 shadow-2xl">
            Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
