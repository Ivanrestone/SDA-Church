import { motion } from 'motion/react';
import { BookOpen, Users } from 'lucide-react';

interface BibleStudiesProps {
  bibleImage: string;
}

export function BibleStudiesSection({ bibleImage }: BibleStudiesProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full opacity-10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-200 rounded-full opacity-10 blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-blue-600 text-sm tracking-widest uppercase mb-4">Deepen Your Faith</p>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-800 mb-6">
              Explore Bible Studies
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Discover the treasures of God's Word through our comprehensive Bible study programs. 
              Whether you're a new believer or have walked with Christ for years, there's always 
              more to learn and explore.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our Bible studies are designed to help you grow in your understanding of Scripture, 
              deepen your relationship with Jesus, and connect with others on the same journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                <BookOpen className="w-5 h-5" />
                Read More
              </button>
              <button className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-lg font-medium transition-all border-2 border-blue-600 flex items-center justify-center gap-2">
                <Users className="w-5 h-5" />
                Join a Study Group
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={bibleImage}
                alt="Open Bible with warm lighting"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>
            
            {/* Floating quote */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl max-w-xs"
            >
              <p className="text-slate-700 italic text-sm">
                "Your word is a lamp to my feet and a light to my path."
              </p>
              <p className="text-blue-600 text-xs mt-2">Psalm 119:105</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
