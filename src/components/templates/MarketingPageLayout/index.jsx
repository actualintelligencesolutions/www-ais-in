import PropTypes from 'prop-types';
import SiteHeader from '../../organisms/SiteHeader';
import SiteFooter from '../../organisms/SiteFooter';
import CTASection from '../../organisms/CTASection';
import siteContent from '../../../content/site.json';

const MarketingPageLayout = ({ children, ctaContent }) => (
  <div className="page-frame">
    <SiteHeader />
    <main>{children}</main>
    <CTASection content={ctaContent || siteContent.contactCta} />
    <SiteFooter />
  </div>
);

MarketingPageLayout.propTypes = {
  children: PropTypes.node.isRequired,
  ctaContent: PropTypes.object,
};

MarketingPageLayout.defaultProps = {
  ctaContent: null,
};

export default MarketingPageLayout;
