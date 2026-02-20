import { motion } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';

export function ServiceTimesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-blue-600 text-sm tracking-widest uppercase mb-4">
            Join Us This Sabbath
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-800 mb-6">
            Service Times
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-blue-50 to-amber-50 rounded-2xl p-8 md:p-12 mb-12 shadow-lg"
          >
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                  <Clock className="w-6 h-6 text-blue-600" />
                  <h3 className="text-2xl font-semibold text-slate-800">Saturdays</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-lg font-medium text-slate-700">Family Worship</p>
                    <p className="text-xl text-blue-600 font-semibold">10:00 AM</p>
                  </div>
                  <div>
                    <p className="text-lg font-medium text-slate-700">Sabbath School</p>
                    <p className="text-xl text-blue-600 font-semibold">11:30 AM</p>
                  </div>
                </div>
              </div>

              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-amber-600" />
                  <h3 className="text-2xl font-semibold text-slate-800">Location</h3>
                </div>
                <p className="text-lg text-slate-700">
                  4009 N. Central Expressway
                  <br />
                  Dallas, Texas 75204
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-lg">
                Get Directions
              </button>
              <button className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-3 rounded-lg font-medium transition-all border-2 border-blue-600">
                Add to Calendar
              </button>
            </div>
          </motion.div>

          {/* Google Map Embed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3353.5897543876924!2d-96.78474!3d32.8180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDQ5JzA0LjgiTiA5NsKwNDcnMDUuMSJX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Church Location Map"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
