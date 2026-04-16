import PropTypes from 'prop-types';
import SiteHeader from '../../organisms/SiteHeader';
import SiteFooter from '../../organisms/SiteFooter';

const LegalPageLayout = ({ children }) => (
  <div className="page-frame">
    <SiteHeader />
    <main>{children}</main>
    <SiteFooter />
  </div>
);

LegalPageLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default LegalPageLayout;
