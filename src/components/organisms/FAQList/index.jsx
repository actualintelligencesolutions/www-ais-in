import PropTypes from 'prop-types';
import SectionHeading from '../../atoms/SectionHeading';
import FAQItem from '../../molecules/FAQItem';
import './style.scss';

const FAQList = ({ content }) => (
  <section className="faq-list section-shell">
    <div className="container">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="faq-list__items">
        {content.items.map((item) => (
          <FAQItem answer={item.answer} key={item.question} question={item.question} />
        ))}
      </div>
    </div>
  </section>
);

FAQList.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.object).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default FAQList;
