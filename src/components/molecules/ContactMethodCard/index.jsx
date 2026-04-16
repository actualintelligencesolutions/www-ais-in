import PropTypes from 'prop-types';
import './style.scss';

const ContactMethodCard = ({ title, value, note }) => (
  <article className="contact-method-card">
    <h3>{title}</h3>
    <p>{value}</p>
    <span>{note}</span>
  </article>
);

ContactMethodCard.propTypes = {
  note: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default ContactMethodCard;
