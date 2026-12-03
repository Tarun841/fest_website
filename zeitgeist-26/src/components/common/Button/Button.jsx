import { Link } from 'react-router-dom'
import styles from './Button.module.css'

/**
 * Pill button-link.
 *  variant: 'primary' (glossy lilac fill) | 'outline' (glass, lilac border)
 *  `to` for internal routes (incl. "/page#section"), `href` for external URLs.
 */
function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const classes = `${styles.button} ${styles[variant]} ${variant === 'outline' ? 'glass' : ''} ${className}`
  const isExternal = href && /^https?:\/\//.test(href)

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <a
      href={href}
      className={classes}
      {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}

export default Button
