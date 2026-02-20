import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

interface AppointmentSectionProps {
  prayerImage: string;
}

export function AppointmentSection({ prayerImage }: AppointmentSectionProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={prayerImage}
          alt="Prayer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-blue-900/90 to-slate-900/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <Calendar className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Schedule a Meeting with Our Pastors
          </h2>
          
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Whether you have questions about faith, need prayer, or want to learn more about 
            our church, our pastoral team is here for you. Schedule a time to connect and 
            let us walk with you on your spiritual journey.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-lg font-medium transition-all shadow-xl flex items-center gap-2 mx-auto"
          >
            Make an Appointment
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          <p className="text-gray-300 mt-6 text-sm">
            You can also reach us at (214) 555-1234 or email us at info@Aglayanfirstsda.org
          </p>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full opacity-10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl" />
    </section>
  );
}
