import PropTypes from 'prop-types';
import './style.scss';

const Eyebrow = ({ children }) => <p className="eyebrow">{children}</p>;

Eyebrow.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Eyebrow;
