import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from './pages/Home';
import ProductsPage from './pages/Products';
import ProductDetailPage from './pages/ProductDetail';
import AboutPage from './pages/About';
import FAQPage from './pages/FAQ';
import ContactPage from './pages/Contact';
import PrivacyPolicyPage from './pages/PrivacyPolicy';
import TermsPage from './pages/Terms';
import ScrollToTop from './components/atoms/ScrollToTop';
import { getProductBySlug } from './services/productService';

const App = () => (
  <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:productSlug" element={<ProductRoute />} />
      <Route path="/solutions" element={<Navigate to="/products" replace />} />
      <Route path="/solutions/:productSlug" element={<LegacyProductRedirect />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </>
);

const LegacyProductRedirect = () => {
  const { productSlug } = useParams();

  return <Navigate to={`/products/${productSlug}`} replace />;
};

const ProductRoute = () => {
  const { productSlug } = useParams();
  const product = getProductBySlug(productSlug);

  if (product?.url) {
    return <ExternalRedirect href={product.url} />;
  }

  return <ProductDetailPage />;
};

const ExternalRedirect = ({ href }) => {
  useEffect(() => {
    window.location.replace(href);
  }, [href]);

  return null;
};

export default App;
