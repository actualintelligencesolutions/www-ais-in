import { Link } from 'react-router-dom';
import siteContent from '../../../content/site.json';
import './style.scss';

const LogoMark = () => (
  <Link className="logo-mark" to="/">
    <span className="logo-mark__symbol">AI</span>
    <span className="logo-mark__text">
      <strong>{siteContent.brand.name}</strong>
      <small>{siteContent.brand.tagline}</small>
    </span>
  </Link>
);

export default LogoMark;
