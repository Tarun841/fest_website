import Button from './Button/Button.jsx'
import { REGISTER_IS_EXTERNAL, REGISTER_LINK } from '../../data/site.js'

/**
 * Register CTA used everywhere. Points to the approved registration URL once
 * it exists in data/site.js; until then, to the registration status note.
 */
function RegisterButton({ children = 'Register Now', url, ...rest }) {
  const target = url ?? REGISTER_LINK
  const external = url ? /^https?:\/\//.test(url) : REGISTER_IS_EXTERNAL
  return external ? (
    <Button href={target} {...rest}>
      {children}
    </Button>
  ) : (
    <Button to={target} {...rest}>
      {children}
    </Button>
  )
}

export default RegisterButton
