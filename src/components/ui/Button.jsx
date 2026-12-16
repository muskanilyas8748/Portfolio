export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon,
  type = "button",
  external = false,
  ...rest
}) {
  const className = `btn btn--${variant}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="btn__icon">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        className={className}
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={className} type={type} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
