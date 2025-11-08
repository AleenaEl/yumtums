'use client';

import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from '@/context/AppContext';
import { Navbar } from '@/components/navbar/page';
import { Footer } from '@/components/footer/page';


import HomePage from './home/page';
import Menu from './menu/page';
import Cart from './cart/page';
import Checkout from './checkout/page';
import Auth from './auth/page';

export default function RootPage() {
 

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <HomePage />
      </motion.div>
    </>
  );
}