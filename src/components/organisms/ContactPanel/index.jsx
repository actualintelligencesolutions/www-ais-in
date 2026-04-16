import PropTypes from 'prop-types';
import SectionHeading from '../../atoms/SectionHeading';
import ContactMethodCard from '../../molecules/ContactMethodCard';
import './style.scss';

const ContactPanel = ({ content }) => (
  <section className="contact-panel section-shell">
    <div className="container contact-panel__grid">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="contact-panel__methods">
        {content.methods.map((item) => (
          <ContactMethodCard
            key={item.title}
            note={item.note}
            title={item.title}
            value={item.value}
          />
        ))}
      </div>
    </div>
  </section>
);

ContactPanel.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string,
    methods: PropTypes.arrayOf(PropTypes.object).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default ContactPanel;
