import PropTypes from 'prop-types';
import Button from '../../atoms/Button';
import Eyebrow from '../../atoms/Eyebrow';
import StatCard from '../../molecules/StatCard';
import './style.scss';

const HeroSection = ({ content }) => (
  <section className="hero-section section-shell">
    <div className="container hero-section__grid">
      <div className="hero-section__content">
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <h1>{content.title}</h1>
        <p>{content.description}</p>
        <div className="hero-section__actions">
          <Button to={content.primaryAction.href}>{content.primaryAction.label}</Button>
          <Button to={content.secondaryAction.href} variant="secondary">
            {content.secondaryAction.label}
          </Button>
        </div>
      </div>
      <aside className="hero-section__panel" aria-label="Key business outcomes">
        <p>{content.panelLabel}</p>
        <div className="hero-section__stats">
          {content.stats.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} />
          ))}
        </div>
      </aside>
    </div>
  </section>
);

HeroSection.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    panelLabel: PropTypes.string.isRequired,
    primaryAction: PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }).isRequired,
    secondaryAction: PropTypes.shape({
      href: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }).isRequired,
    stats: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      }),
    ).isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default HeroSection;
