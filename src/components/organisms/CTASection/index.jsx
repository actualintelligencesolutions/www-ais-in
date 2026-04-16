import PropTypes from 'prop-types';
import Button from '../../atoms/Button';
import './style.scss';

const CTASection = ({ content }) => (
  <section className="cta-section section-shell">
    <div className="container">
      <div className="cta-section__panel">
        <div>
          <p>{content.title}</p>
          <span>{content.description}</span>
        </div>
        <div className="cta-section__actions">
          <Button to={content.primaryAction.href}>{content.primaryAction.label}</Button>
          <Button to={content.secondaryAction.href} variant="secondary">
            {content.secondaryAction.label}
          </Button>
        </div>
      </div>
    </div>
  </section>
);

CTASection.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    primaryAction: PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }).isRequired,
    secondaryAction: PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default CTASection;
