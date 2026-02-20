import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';
import Slider from 'react-slick';

interface NewsEventsProps {
  youthImage: string;
  celebrationImage: string;
}

export function NewsEventsSection({ youthImage, celebrationImage }: NewsEventsProps) {
  const news = [
    {
      title: 'New Bible Study Series Starting',
      date: 'Feb 15, 2026',
      description: 'Join us for an in-depth study of the book of Romans',
      image: youthImage,
    },
    {
      title: 'Community Service Day',
      date: 'Feb 22, 2026',
      description: 'Serving our Aglayan community with love and compassion',
      image: celebrationImage,
    },
  ];

  const events = [
    {
      date: { day: '15', month: 'FEB' },
      title: 'Youth Fellowship Night',
      time: '7:00 PM',
      location: 'Church Fellowship Hall',
    },
    {
      date: { day: '22', month: 'FEB' },
      title: 'Prayer & Praise Service',
      time: '6:00 PM',
      location: 'Main Sanctuary',
    },
    {
      date: { day: '29', month: 'FEB' },
      title: 'Community Outreach',
      time: '10:00 AM',
      location: 'Downtown Aglayan',
    },
  ];

  const carouselImages = [youthImage, celebrationImage];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-blue-600 text-sm tracking-widest uppercase mb-4">Stay Connected</p>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-800 mb-6">
            News & Events
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See what's happening in our church community
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Latest News */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">Latest News</h3>
            <div className="space-y-6">
              {news.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                >
                  <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <div className="text-sm text-blue-600 mb-2">{item.date}</div>
                    <h4 className="text-xl font-semibold text-slate-800 mb-2">{item.title}</h4>
                    <p className="text-slate-600 mb-4">{item.description}</p>
                    <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 group">
                      Read More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-slate-800 mb-6">Upcoming Events</h3>
            <div className="space-y-4">
              {events.map((event, index) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ x: 8 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer flex gap-6"
                >
                  <div className="bg-blue-600 text-white rounded-lg p-4 text-center min-w-[80px] h-fit">
                    <div className="text-2xl font-bold">{event.date.day}</div>
                    <div className="text-xs uppercase">{event.date.month}</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">{event.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                      <Clock className="w-4 h-4" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <MapPin className="w-4 h-4" />
                      {event.location}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Photo Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-semibold text-slate-800 mb-6 text-center">
            See What's New
          </h3>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <Slider {...sliderSettings}>
              {carouselImages.map((image, index) => (
                <div key={index}>
                  <img
                    src={image}
                    alt={`Church activity ${index + 1}`}
                    className="w-full h-96 object-cover"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
