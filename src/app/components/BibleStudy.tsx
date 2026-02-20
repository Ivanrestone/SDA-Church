import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { BookOpen, Users } from "lucide-react";

export function BibleStudy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-4 bg-[#e8f0f7]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl text-[#1e3a5f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Explore Bible Studies
            </h2>
            <p className="text-[#1a2332] mb-6 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Deepen your faith and understanding through our comprehensive Bible study programs. 
              Whether you're new to Scripture or seeking to grow in your knowledge, we have 
              resources and groups for every stage of your spiritual journey.
            </p>
            <p className="text-[#5f6c7d] mb-8 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Join fellow believers in discovering the timeless truths of God's Word through 
              interactive discussions, prayer, and fellowship.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-[#1e3a5f] hover:bg-[#2d5080] text-white px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-xl flex items-center gap-2 justify-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                <BookOpen className="w-5 h-5" />
                Read More
              </button>
              <button className="group bg-[#d4a574] hover:bg-[#c49565] text-white px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-xl flex items-center gap-2 justify-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                <Users className="w-5 h-5" />
                Join a Study Group
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1703292227601-d57b5b845c14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMHN0dWR5JTIwb3BlbiUyMGJvb2slMjB3YXJtJTIwbGlnaHR8ZW58MXx8fHwxNzcwODgxNDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Bible Study"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Floating scripture card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs"
            >
              <p className="text-[#1e3a5f] italic mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                "Your word is a lamp to my feet and a light to my path."
              </p>
              <p className="text-[#5f6c7d] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                — Psalm 119:105
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
