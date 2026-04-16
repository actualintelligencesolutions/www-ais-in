import PropTypes from 'prop-types';
import Tag from '../../atoms/Tag';
import './style.scss';

const FeatureCard = ({ title, description, eyebrow, items }) => (
  <article className="feature-card">
    {eyebrow && <Tag>{eyebrow}</Tag>}
    <h3>{title}</h3>
    <p>{description}</p>
    {items?.length > 0 && (
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </article>
);

FeatureCard.propTypes = {
  description: PropTypes.string.isRequired,
  eyebrow: PropTypes.string,
  items: PropTypes.arrayOf(PropTypes.string),
  title: PropTypes.string.isRequired,
};

FeatureCard.defaultProps = {
  eyebrow: '',
  items: [],
};

export default FeatureCard;
