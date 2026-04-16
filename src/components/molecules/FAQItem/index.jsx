import PropTypes from 'prop-types';
import './style.scss';

const FAQItem = ({ question, answer }) => (
  <details className="faq-item">
    <summary>{question}</summary>
    <p>{answer}</p>
  </details>
);

FAQItem.propTypes = {
  answer: PropTypes.string.isRequired,
  question: PropTypes.string.isRequired,
};

export default FAQItem;
