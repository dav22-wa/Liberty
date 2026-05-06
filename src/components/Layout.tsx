import { Outlet } from 'react-router-dom';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import EmergencyBanner from './layout/EmergencyBanner';
import ScrollToTop from './layout/ScrollToTop';
import FloatingActions from './layout/FloatingActions';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <EmergencyBanner />
      <Navbar />
      <main className="flex-grow pb-16 sm:pb-0">
        <Outlet />
      </main>
      <FloatingActions />
      <Footer />
    </div>
  );
}
