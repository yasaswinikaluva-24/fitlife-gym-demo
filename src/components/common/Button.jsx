import './Button.css'

/**
 * Reusable button/anchor CTA component supporting primary neon-lime,
 * secondary outline, and ghost variants.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim()

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={props.type || 'button'} {...props}>
      {children}
    </button>
  )
}
