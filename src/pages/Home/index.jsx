import content from './content.json';
import './style.scss';
import useSeo from '../../hooks/useSeo';
import MarketingPageLayout from '../../components/templates/MarketingPageLayout';
import HeroSection from '../../components/organisms/HeroSection';
import FeatureGrid from '../../components/organisms/FeatureGrid';
import PillarGrid from '../../components/organisms/PillarGrid';
import FAQList from '../../components/organisms/FAQList';
import { getAllProducts } from '../../services/productService';

const HomePage = () => {
  useSeo(content.seo);

  return (
    <MarketingPageLayout ctaContent={content.cta}>
      <div className="home-page">
        <HeroSection content={content.hero} />
        <FeatureGrid content={content.valueProps} />
        <PillarGrid intro={content.solutions} products={getAllProducts()} />
        <FeatureGrid content={content.process} />
        <FAQList content={content.faqPreview} />
      </div>
    </MarketingPageLayout>
  );
};

export default HomePage;
