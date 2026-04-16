import content from './content.json';
import './style.scss';
import useSeo from '../../hooks/useSeo';
import MarketingPageLayout from '../../components/templates/MarketingPageLayout';
import ContactPanel from '../../components/organisms/ContactPanel';

const ContactPage = () => {
  useSeo(content.seo);

  return (
    <MarketingPageLayout ctaContent={content.cta}>
      <div className="contact-page">
        <ContactPanel content={content.contact} />
      </div>
    </MarketingPageLayout>
  );
};

export default ContactPage;
