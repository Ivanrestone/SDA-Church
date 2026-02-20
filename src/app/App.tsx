import { useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { QuickInfo } from './components/QuickInfo';
import { Mission } from './components/Mission';
import { Study } from './components/Study';
import { Ministries } from './components/Ministries';
import { Serve } from './components/Serve';
import { NewsEvents } from './components/NewsEvents';
import { Membership } from './components/Membership';
import { ServiceTimes } from './components/ServiceTimes';
import { Appointment } from './components/Appointment';
import { GlobalSDA } from './components/GlobalSDA';
import { CoreValues } from './components/CoreValues';
import { Footer } from './components/Footer';


export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <QuickInfo />
    
      <Study />
      <Ministries />
     
      
      <NewsEvents />
      <Membership />
      <ServiceTimes />
      <Appointment />
      <GlobalSDA />
      <CoreValues />
      <Footer />
    </div>
  );
}
