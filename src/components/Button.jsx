
const Button = ({
  label,
  href,
  variant = 'primary', // primary | accent | outline | outline-light | whatsapp
  onClick,
  icon,
  type = 'button',
  className = '',
}) => {
  const cls = `btn btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={cls}>
        {icon && icon}
        {label}
      </a>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick}>
      {icon && icon}
      {label}
    </button>
  );
};

export default Button;
