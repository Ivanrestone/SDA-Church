import { motion } from 'motion/react';
import { Play, Calendar, BookOpen } from 'lucide-react';

interface HeroSectionProps {
  AglayanImage: string;
  worshipImage: string;
}

export function HeroSection({ AglayanImage, worshipImage }: HeroSectionProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
   
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/90 z-10" />
        <img
          src={AglayanImage}
          alt="Aglayan skyline"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <img
          src={worshipImage}
          alt="Church worship"
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-amber-400 text-sm md:text-base tracking-widest uppercase mb-4"
          >
            Aglayan First Seventh-day Adventist Church
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6"
          >
            A Place to Grow, Serve, and Connect in Christ
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-2xl md:text-3xl text-amber-300 font-light mb-6 italic"
          >
            Love Aglayan. Love First.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-base md:text-lg text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Welcome to Aglayan SDA, where the heart of our city meets the love of Christ. 
            Whether you're new to Aglayan or have lived here for years, you have a place here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Plan Your Visit
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-medium transition-all border border-white/30 flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch Live
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-medium transition-all border border-white/30 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Explore Bible Studies
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Scripture */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-center"
        >
          <motion.p
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/90 text-sm md:text-base italic max-w-xl"
          >
            "And over all these virtues put on love..."
            <span className="block text-amber-300 text-xs mt-1">Colossians 3:14</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
