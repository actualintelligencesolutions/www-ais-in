import { Navigate, useParams } from 'react-router-dom';
import content from './content.json';
import './style.scss';
import useSeo from '../../hooks/useSeo';
import MarketingPageLayout from '../../components/templates/MarketingPageLayout';
import ProductHero from '../../components/organisms/ProductHero';
import FeatureGrid from '../../components/organisms/FeatureGrid';
import UseCaseGrid from '../../components/organisms/UseCaseGrid';
import { getProductBySlug, getProductDetailContent } from '../../services/productService';

const ProductDetailPage = () => {
  const { productSlug } = useParams();
  const product = getProductBySlug(productSlug);
  const detailContent = product ? getProductDetailContent(product.slug) : null;

  useSeo(detailContent?.seo);

  if (!product || !detailContent) {
    return <Navigate to="/products" replace />;
  }

  return (
    <MarketingPageLayout ctaContent={detailContent.cta || content.cta}>
      <div className="product-detail-page">
        <ProductHero content={detailContent.hero || content.hero} product={product} />
        <FeatureGrid content={detailContent.capabilities || content.capabilities} />
        <UseCaseGrid content={detailContent.useCases || content.useCases} />
      </div>
    </MarketingPageLayout>
  );
};

export default ProductDetailPage;
