import { AppProvider } from '@/context/AppContext';

import './globals.css';
import { ClientLayout } from '@/components/clientLayout/page';

export const metadata = {
  title: 'FoodExpress - Delicious Food Delivery',
  description: 'Order your favorite food online',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <ClientLayout>{children}</ClientLayout>
        </AppProvider>
      </body>
    </html>
  );
}