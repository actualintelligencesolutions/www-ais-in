import siteContent from '../../../content/site.json';
import LogoMark from '../../atoms/LogoMark';
import Button from '../../atoms/Button';
import NavLinkItem from '../../molecules/NavLinkItem';
import './style.scss';

const SiteHeader = () => (
  <header className="site-header">
    <div className="container site-header__inner">
      <LogoMark />
      <nav aria-label="Primary navigation" className="site-header__nav">
        {siteContent.navigation.map((item) => (
          <NavLinkItem item={item} key={item.path} />
        ))}
      </nav>
      <Button to="/contact" variant="secondary">
        Talk to Us
      </Button>
    </div>
  </header>
);

export default SiteHeader;
