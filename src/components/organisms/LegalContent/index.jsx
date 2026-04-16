import PropTypes from 'prop-types';
import SectionHeading from '../../atoms/SectionHeading';
import './style.scss';

const LegalContent = ({ content }) => (
  <section className="legal-content section-shell">
    <div className="container legal-content__shell">
      <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.intro} />
      <div className="legal-content__sections">
        {content.sections.map((section) => (
          <article key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        ))}
      </div>
    </div>
  </section>
);

LegalContent.propTypes = {
  content: PropTypes.shape({
    eyebrow: PropTypes.string,
    intro: PropTypes.string.isRequired,
    sections: PropTypes.arrayOf(PropTypes.object).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default LegalContent;
