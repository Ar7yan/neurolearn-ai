import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import { Toaster } from '@/components/ui/sonner';

const AppShell = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A] relative overflow-x-hidden">
      <Header />

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />
      <Toaster theme="dark" position="top-right" richColors />
    </div>
  );
};

export default AppShell;