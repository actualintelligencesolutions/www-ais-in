import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import SectionHeading from '../../atoms/SectionHeading';
import Tag from '../../atoms/Tag';
import './style.scss';

const PillarGrid = ({ intro, products }) => (
  <section className="pillar-grid section-shell">
    <div className="container">
      <SectionHeading
        eyebrow={intro.eyebrow}
        title={intro.title}
        description={intro.description}
      />
      <div className="pillar-grid__items">
        {products.map((product) => (
          <article className="pillar-grid__card" key={product.slug}>
            <Tag>{product.category}</Tag>
            <h3>{product.name}</h3>
            <p>{product.summary}</p>
            <ul>
              {product.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            {product.url ? (
              <a href={product.url}>View product</a>
            ) : (
              <Link to={`/products/${product.slug}`}>View product</Link>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

PillarGrid.propTypes = {
  intro: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string,
    title: PropTypes.string.isRequired,
  }).isRequired,
  products: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default PillarGrid;
