import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './style.scss';

const Button = ({ children, href, to, variant, className, ...rest }) => {
  const classes = ['button', `button--${variant}`, className].filter(Boolean).join(' ');

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a className={classes} href={href} {...rest}>
      {children}
    </a>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  href: PropTypes.string,
  to: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
};

Button.defaultProps = {
  className: '',
  href: undefined,
  to: undefined,
  variant: 'primary',
};

export default Button;
