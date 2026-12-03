import styles from './Button.module.css'

/**
 * Pill link-button.
 *  variant: 'primary' (glossy lilac fill) | 'outline' (glass, lilac border)
 */
function Button({ href, variant = 'primary', className = '', children, ...rest }) {
  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]} ${variant === 'outline' ? 'glass' : ''} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}

export default Button
