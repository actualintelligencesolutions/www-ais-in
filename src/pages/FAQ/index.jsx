import content from './content.json';
import './style.scss';
import useSeo from '../../hooks/useSeo';
import MarketingPageLayout from '../../components/templates/MarketingPageLayout';
import FAQList from '../../components/organisms/FAQList';

const FAQPage = () => {
  useSeo(content.seo);

  return (
    <MarketingPageLayout ctaContent={content.cta}>
      <div className="faq-page">
        <FAQList content={content.faq} />
      </div>
    </MarketingPageLayout>
  );
};

export default FAQPage;
