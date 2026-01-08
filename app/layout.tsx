
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';

import './globals.css';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="bg-black text-white antialiased"
      >
        <Navbar/>

        <main className=" min-h-full">
          {children}
        </main>
        <Footer/> 
      </body>
    </html>
  );
}
