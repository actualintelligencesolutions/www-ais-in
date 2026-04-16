import content from './content.json';
import './style.scss';
import useSeo from '../../hooks/useSeo';
import MarketingPageLayout from '../../components/templates/MarketingPageLayout';
import SectionHeading from '../../components/atoms/SectionHeading';
import FeatureGrid from '../../components/organisms/FeatureGrid';

const AboutPage = () => {
  useSeo(content.seo);

  return (
    <MarketingPageLayout ctaContent={content.cta}>
      <div className="about-page">
        <section className="section-shell">
          <div className="container about-page__hero">
            <SectionHeading
              eyebrow={content.hero.eyebrow}
              title={content.hero.title}
              description={content.hero.description}
            />
          </div>
        </section>
        <FeatureGrid content={content.principles} />
      </div>
    </MarketingPageLayout>
  );
};

export default AboutPage;
