import PropTypes from 'prop-types';
import SectionHeading from '../../atoms/SectionHeading';
import FeatureCard from '../../molecules/FeatureCard';
import './style.scss';

const FeatureGrid = ({ content }) => (
  <section className="feature-grid section-shell">
    <div className="container">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="feature-grid__items">
        {content.items.map((item) => (
          <FeatureCard
            key={item.title}
            description={item.description}
            eyebrow={item.eyebrow}
            items={item.items}
            title={item.title}
          />
        ))}
      </div>
    </div>
  </section>
);

FeatureGrid.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.object).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default FeatureGrid;
