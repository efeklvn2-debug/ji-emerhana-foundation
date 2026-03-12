import Header from '@/components/Header';
import Hero from '@/components/Hero';
import EmevorConnection from '@/components/EmevorConnection';
import EducationalSupport from '@/components/EducationalSupport';
import SuccessStories from '@/components/SuccessStories';
import AboutFounder from '@/components/AboutFounder';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <EmevorConnection />
        <EducationalSupport />
        <SuccessStories />
        <AboutFounder />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}