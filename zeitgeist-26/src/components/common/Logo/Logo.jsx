import { useId } from 'react'
import shading from '../../../assets/brand/zeitgeist-shading.webp'
import { ART_SIZE, FULL_VIEWBOX, MARK_VIEWBOX, SHIELD_PATH, WORDMARK_PATH } from './logoPaths.js'
import styles from './Logo.module.css'

/**
 * Official Zeitgeist'26 logo (123.png), resolution-independent.
 *
 * The traced vector outline clips the original artwork's shading (AI-upscaled
 * 4x), so the edges are vector-sharp at any size (4K included) while the
 * glossy colours are exactly the original. Background is transparent, and the
 * glow is drawn from the vector shape, so it is sharp too.
 *
 *  variant="mark" – shield only
 *  variant="full" – shield + ZEITGEIST'26 wordmark
 * Pass title="" when the logo is decorative (e.g. next to visible text).
 * Pass glow={false} for the plain logo without the cyan halo.
 */
function Logo({ variant = 'mark', className = '', title = "Zeitgeist'26", glow = true }) {
  const uid = useId().replace(/:/g, '')
  const clipId = `${uid}-clip`
  const glowId = `${uid}-glow`
  const isFull = variant === 'full'
  const outline = isFull ? SHIELD_PATH + WORDMARK_PATH : SHIELD_PATH

  return (
    <svg
      className={`${styles.logo} ${className}`}
      viewBox={isFull ? FULL_VIEWBOX : MARK_VIEWBOX}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={outline} clipRule="evenodd" />
        </clipPath>
        {/* soft cyan / blue halo, like the original artwork's glow */}
        <filter
          id={glowId}
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={ART_SIZE.width}
          height={ART_SIZE.height}
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="near" />
          <feFlood floodColor="#00E5FF" floodOpacity="0.55" />
          <feComposite in2="near" operator="in" result="nearGlow" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="20" result="far" />
          <feFlood floodColor="#007BFF" floodOpacity="0.32" />
          <feComposite in2="far" operator="in" result="farGlow" />
          <feMerge>
            <feMergeNode in="farGlow" />
            <feMergeNode in="nearGlow" />
          </feMerge>
        </filter>
      </defs>

      <path d={outline} fillRule="evenodd" fill="#00E0F0" filter={glow ? `url(#${glowId})` : undefined} />
      <image
        href={shading}
        x="0"
        y="0"
        width={ART_SIZE.width}
        height={ART_SIZE.height}
        preserveAspectRatio="none"
        clipPath={`url(#${clipId})`}
      />
    </svg>
  )
}

export default Logo
