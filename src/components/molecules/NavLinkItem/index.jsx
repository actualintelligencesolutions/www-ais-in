import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import './style.scss';

const NavLinkItem = ({ item }) => (
  <NavLink
    className={({ isActive }) =>
      ['nav-link-item', isActive ? 'nav-link-item--active' : ''].filter(Boolean).join(' ')
    }
    to={item.path}
  >
    {item.label}
  </NavLink>
);

NavLinkItem.propTypes = {
  item: PropTypes.shape({
    label: PropTypes.string.isRequired,
    path: PropTypes.string.isRequired,
  }).isRequired,
};

export default NavLinkItem;
