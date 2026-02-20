import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Users, Heart, Compass, BookOpen, HandHeart, Music } from 'lucide-react';

export function Ministries() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const ministries = [
    {
      icon: Users,
      title: 'Youth Ministry',
      description: 'Empowering the next generation to grow in faith and leadership',
    },
    {
      icon: Heart,
      title: "Women's Ministry",
      description: 'Building community and spiritual growth among women',
    },
    {
      icon: Compass,
      title: 'Pathfinders',
      description: 'Adventure and character development for youth',
    },
    {
      icon: BookOpen,
      title: 'Sabbath School',
      description: 'Deep Bible study and fellowship for all ages',
    },
    {
      icon: HandHeart,
      title: 'Outreach',
      description: 'Serving our community with the love of Christ',
    },
    {
      icon: Music,
      title: 'Worship Team',
      description: 'Leading our congregation in praise and worship',
    },
  ];

  return (
    <section id="ministries" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Our Ministries
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover opportunities to connect, serve, and grow in your faith through our diverse ministries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ministries.map((ministry, index) => (
            <motion.div
              key={ministry.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-border cursor-pointer relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-300 rounded-2xl"></div>
              
              <div className="relative z-10">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <ministry.icon className="text-primary group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 className="text-2xl mb-3 text-primary group-hover:text-primary transition-colors">
                  {ministry.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {ministry.description}
                </p>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-accent/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#find-ministry"
            className="inline-block bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Find a Ministry
          </a>
        </motion.div>
      </div>
    </section>
  );
}
