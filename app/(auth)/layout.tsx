
import Navbar from "../components/layout/Navbar";

export default function AuthLayout({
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
      </body>
    </html>
  );
}