import { Link } from 'react-router-dom';
import siteContent from '../../../content/site.json';
import LogoMark from '../../atoms/LogoMark';
import './style.scss';

const SiteFooter = () => (
  <footer className="site-footer">
    <div className="container site-footer__grid">
      <div className="site-footer__brand">
        <LogoMark />
        <p>{siteContent.footer.blurb}</p>
        <div className="site-footer__meta">
          <span>{siteContent.footer.meta.email}</span>
          <span>{siteContent.footer.meta.location}</span>
        </div>
      </div>
      {siteContent.footer.columns.map((column) => (
        <div className="site-footer__column" key={column.title}>
          <h3>{column.title}</h3>
          {column.links.map((link) => (
            <Link key={link.path} to={link.path}>
              {link.label}
            </Link>
          ))}
        </div>
      ))}
    </div>
  </footer>
);

export default SiteFooter;
