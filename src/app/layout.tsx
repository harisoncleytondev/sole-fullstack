import UserProvider from './contexts/user/UserProvider';
import './globals.css';
import { Navbar } from '@/src/app/components/navbar';

export const metadata = {
  title: 'Sole',
  description: 'Cuide da sua pele.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" data-scroll-behavior="smooth">
      <body>
        <UserProvider>
          <Navbar />
          {children}
        </UserProvider>
      </body>
    </html>
  );
}
