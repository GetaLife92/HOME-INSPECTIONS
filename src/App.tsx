import { useEffect, useState } from 'react';
import { BookingCartProvider } from './context/BookingCartContext';
import { fetchServices, fetchApprovedReviews, fetchFaqItems } from './lib/api';
import type { Service, Review, FaqItem } from './types';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import FloatingCartBar from './components/FloatingCartBar';
import CheckoutSection from './components/CheckoutSection';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

function AppContent() {
  const [services, setServices] = useState<Service[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [faqItems, setFaqItems] = useState<FaqItem[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [loadingFaq, setLoadingFaq] = useState(true);
  const [servicesError, setServicesError] = useState<string | null>(null);
  const [reviewsError, setReviewsError] = useState<string | null>(null);
  const [faqError, setFaqError] = useState<string | null>(null);

  useEffect(() => {
    fetchServices()
      .then(setServices)
      .catch(() => setServicesError('Failed to load'))
      .finally(() => setLoadingServices(false));

    fetchApprovedReviews()
      .then(setReviews)
      .catch(() => setReviewsError('Failed to load'))
      .finally(() => setLoadingReviews(false));

    fetchFaqItems()
      .then(setFaqItems)
      .catch(() => setFaqError('Failed to load'))
      .finally(() => setLoadingFaq(false));
  }, []);

  return (
    <div className="min-h-screen bg-off-white">
      <Navbar />
      <main>
        <HeroSection reviews={reviews} />
        <ServicesSection
          services={services}
          loading={loadingServices}
          error={servicesError}
        />
        <CheckoutSection />
        <ReviewsSection
          reviews={reviews}
          services={services}
          loading={loadingReviews}
          error={reviewsError}
        />
        <FAQSection
          faqItems={faqItems}
          loading={loadingFaq}
          error={faqError}
        />
      </main>
      <Footer />
      <FloatingCartBar />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BookingCartProvider>
        <AppContent />
      </BookingCartProvider>
    </ErrorBoundary>
  );
}
