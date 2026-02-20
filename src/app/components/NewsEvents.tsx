import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import Slider from 'react-slick';
import { Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

export function NewsEvents() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const news = [
    {
      title: 'Community Food Drive Success',
      date: 'February 8, 2026',
      description: 'Thank you to everyone who participated in our community food drive. Together, we collected over 2,000 items for local families in need.',
      image: 'https://images.unsplash.com/photo-1758599668125-e154250f24bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWxwaW5nJTIwaGFuZHMlMjBjb21tdW5pdHklMjBzZXJ2aWNlfGVufDF8fHx8MTc3MDc4ODg0MXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Youth Leadership Conference',
      date: 'February 5, 2026',
      description: 'Our youth ministry hosted an inspiring leadership conference with guest speakers and workshops focused on spiritual growth.',
      image: 'https://images.unsplash.com/photo-1758275557348-23950a3ddeae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIweW91dGglMjBncm91cCUyMGhhcHB5fGVufDF8fHx8MTc3MDg4MTc0OXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'New Bible Study Series',
      date: 'February 1, 2026',
      description: 'Join us for our new Wednesday evening Bible study series exploring the Book of Acts and the early church.',
      image: 'https://images.unsplash.com/photo-1703292227601-d57b5b845c14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcGVuJTIwYmlibGUlMjB3YXJtJTIwbGlnaHR8ZW58MXx8fHwxNzcwODgwODM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const events = [
    {
      title: 'Sabbath Worship Service',
      date: 'February 14, 2026',
      time: '10:00 AM',
      type: 'Weekly',
    },
    {
      title: 'Pathfinders Adventure Day',
      date: 'February 21, 2026',
      time: '9:00 AM',
      type: 'Special Event',
    },
    {
      title: 'Prayer Meeting',
      date: 'February 18, 2026',
      time: '7:00 PM',
      type: 'Weekly',
    },
    {
      title: 'Community Outreach',
      date: 'February 28, 2026',
      time: '2:00 PM',
      type: 'Monthly',
    },
  ];

  const carouselImages = [
    'https://images.unsplash.com/photo-1638866413606-e070e7defe21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjB3b3JzaGlwJTIwY29tbXVuaXR5JTIwZGl2ZXJzZXxlbnwxfHx8fDE3NzA4ODE3NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1762967020428-66cdb1a6d789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBpbnRlcmlvciUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfHx8fDE3NzA4ODE3NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1758275557348-23950a3ddeae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIweW91dGglMjBncm91cCUyMGhhcHB5fGVufDF8fHx8MTc3MDg4MTc0OXww&ixlib=rb-4.1.0&q=80&w=1080',
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <section id="events" className="py-24 bg-gradient-to-br from-blue-50 to-amber-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            News & Events
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Stay connected with what's happening in our church community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Latest News */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl font-serif text-primary mb-8">Latest News</h3>
            <div className="space-y-6">
              {news.map((item, index) => (
                <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">{item.date}</p>
                    <h4 className="text-xl text-primary mb-3">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-3xl font-serif text-primary mb-8">Upcoming Events</h3>
            <div className="space-y-4">
              {events.map((event, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-white rounded-lg p-3 flex flex-col items-center min-w-[70px]">
                      <div className="text-2xl">{new Date(event.date).getDate()}</div>
                      <div className="text-xs uppercase">{new Date(event.date).toLocaleString('default', { month: 'short' })}</div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-xs">
                          {event.type}
                        </span>
                      </div>
                      <h4 className="text-xl text-primary mb-2">{event.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          {event.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          {event.time}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Photo Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-3xl font-serif text-primary mb-8 text-center">Church Life Gallery</h3>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <Slider {...settings}>
              {carouselImages.map((image, index) => (
                <div key={index} className="outline-none">
                  <img src={image} alt={`Church gallery ${index + 1}`} className="w-full h-[400px] object-cover" />
                </div>
              ))}
            </Slider>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#see-more"
            className="inline-block bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
          >
            See What's New
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-primary rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200"
    >
      <ChevronRight size={24} />
    </button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-primary rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200"
    >
      <ChevronLeft size={24} />
    </button>
  );
}
