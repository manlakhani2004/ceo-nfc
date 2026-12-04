import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import CompanyNfcCard from './pages/CompanyNfcCard';
import { loaders, preload } from './pages/loaders';

// Inner pages are code-split so the NFC landing page loads as fast as possible.
const ProductsPage = lazy(loaders.products);
const ProductDetailPage = lazy(loaders.productDetail);
const ServicesPage = lazy(loaders.services);
const ServiceDetailPage = lazy(loaders.serviceDetail);

/** Once the card has loaded and the browser is idle, fetch the Products/Services pages in the background. */
function PreloadWhenIdle() {
  useEffect(() => {
    const run = () => ['products', 'services'].forEach(preload);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 2500);
    return () => clearTimeout(t);
  }, []);
  return null;
}

/** Start each new page at the top (filter changes on /products keep their position). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <PreloadWhenIdle />
        <Suspense fallback={<div className="min-h-dvh bg-white sm:bg-transparent" />}>
          <Routes>
            <Route path="/" element={<CompanyNfcCard />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:id" element={<ServiceDetailPage />} />
            <Route path="*" element={<CompanyNfcCard />} />
          </Routes>
        </Suspense>
      </MotionConfig>
    </LazyMotion>
  );
}
