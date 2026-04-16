import content from './content.json';
import './style.scss';
import useSeo from '../../hooks/useSeo';
import LegalPageLayout from '../../components/templates/LegalPageLayout';
import LegalContent from '../../components/organisms/LegalContent';

const PrivacyPolicyPage = () => {
  useSeo(content.seo);

  return (
    <LegalPageLayout>
      <div className="privacy-policy-page">
        <LegalContent content={content.legal} />
      </div>
    </LegalPageLayout>
  );
};

export default PrivacyPolicyPage;
