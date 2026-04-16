import PropTypes from 'prop-types';
import './style.scss';

const StatCard = ({ value, label }) => (
  <article className="stat-card">
    <strong>{value}</strong>
    <span>{label}</span>
  </article>
);

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default StatCard;
