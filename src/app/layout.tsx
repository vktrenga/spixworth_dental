import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="description" content="Spixworth Dental Clinic - Quality dental care for families and individuals. NHS and private treatments available." />
        <meta name="keywords" content="dentist, dental clinic, NHS, private, Spixworth, oral health, appointment" />
        <meta name="author" content="Spixworth Dental Clinic" />
        <meta property="og:title" content="Spixworth Dental Clinic" />
        <meta property="og:description" content="Quality dental care for families and individuals in Spixworth. NHS and private treatments available." />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_GB" />
      </head>
      <body>
        <Navbar />
        {children}
        <div className="mt-10" />
        <Footer />
      </body>
    </html>
  );
}
