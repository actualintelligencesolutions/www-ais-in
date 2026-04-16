import PropTypes from 'prop-types';
import './style.scss';

const Tag = ({ children }) => <span className="tag">{children}</span>;

Tag.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Tag;
