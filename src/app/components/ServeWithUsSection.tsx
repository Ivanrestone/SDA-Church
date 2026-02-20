import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ServeWithUsProps {
  communityImage: string;
}

export function ServeWithUsSection({ communityImage }: ServeWithUsProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={communityImage}
          alt="Community serving"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-slate-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-4">
            Make A Difference
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Use Your Gifts to Make a Difference
          </h2>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            God has given each of us unique talents and abilities. When we use them to serve 
            others, we not only bless our community but also grow in our faith and experience 
            the joy of being Christ's hands and feet in Aglayan.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-lg font-medium transition-all shadow-xl flex items-center gap-2 mx-auto"
          >
            Get Involved
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500 rounded-full opacity-10 blur-3xl" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl" />
    </section>
  );
}
