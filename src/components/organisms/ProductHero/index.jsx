import PropTypes from 'prop-types';
import Button from '../../atoms/Button';
import Tag from '../../atoms/Tag';
import './style.scss';

const ProductHero = ({ product, content }) => (
  <section className="product-hero section-shell">
    <div className="container product-hero__grid">
      <div className="product-hero__content">
        <Tag>{product.category}</Tag>
        <h1>{product.name}</h1>
        <p>{product.summary}</p>
        <div className="product-hero__actions">
          <Button to={content.primaryAction.href}>{content.primaryAction.label}</Button>
          <Button to={content.secondaryAction.href} variant="secondary">
            {content.secondaryAction.label}
          </Button>
        </div>
      </div>
      <div className="product-hero__panel">
        <p>{content.panelTitle}</p>
        <ul>
          {product.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

ProductHero.propTypes = {
  content: PropTypes.shape({
    panelTitle: PropTypes.string.isRequired,
    primaryAction: PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }).isRequired,
    secondaryAction: PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  product: PropTypes.shape({
    category: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    name: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductHero;
