import content from './content.json';
import './style.scss';
import useSeo from '../../hooks/useSeo';
import MarketingPageLayout from '../../components/templates/MarketingPageLayout';
import SectionHeading from '../../components/atoms/SectionHeading';
import PillarGrid from '../../components/organisms/PillarGrid';
import UseCaseGrid from '../../components/organisms/UseCaseGrid';
import { getAllProducts } from '../../services/productService';

const ProductsPage = () => {
  useSeo(content.seo);

  return (
    <MarketingPageLayout ctaContent={content.cta}>
      <div className="products-page">
        <section className="section-shell">
          <div className="container">
            <SectionHeading
              eyebrow={content.hero.eyebrow}
              title={content.hero.title}
              description={content.hero.description}
            />
          </div>
        </section>
        <PillarGrid intro={content.pillarsIntro} products={getAllProducts()} />
        <UseCaseGrid content={content.useCases} />
      </div>
    </MarketingPageLayout>
  );
};

export default ProductsPage;
