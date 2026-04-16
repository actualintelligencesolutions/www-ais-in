import PropTypes from 'prop-types';
import Eyebrow from '../Eyebrow';
import './style.scss';

const SectionHeading = ({ eyebrow, title, description, align }) => (
  <div className={`section-heading section-heading--${align}`}>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
);

SectionHeading.propTypes = {
  align: PropTypes.oneOf(['left', 'center']),
  description: PropTypes.string,
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
};

SectionHeading.defaultProps = {
  align: 'left',
  description: '',
  eyebrow: '',
};

export default SectionHeading;
