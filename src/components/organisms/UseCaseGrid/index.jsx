import PropTypes from 'prop-types';
import SectionHeading from '../../atoms/SectionHeading';
import './style.scss';

const UseCaseGrid = ({ content }) => (
  <section className="use-case-grid section-shell">
    <div className="container">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="use-case-grid__items">
        {content.items.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

UseCaseGrid.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.object).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default UseCaseGrid;
