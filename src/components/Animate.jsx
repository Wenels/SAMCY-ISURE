import { useScrollAnimation } from '../hooks/useScrollAnimation'

/**
 * Animate children into view when they enter the viewport.
 *
 * Props:
 *  animation  — 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in' | 'fade-in'
 *  delay      — CSS transition delay string e.g. '100ms'
 *  className  — extra class names
 *  style      — extra inline styles
 *  tag        — HTML tag to render (default: 'div')
 */
export default function Animate({
  children,
  animation = 'fade-up',
  delay = '0ms',
  className = '',
  style = {},
  tag: Tag = 'div',
  threshold,
}) {
  const { ref, isVisible } = useScrollAnimation(threshold ? { threshold } : {})

  return (
    <Tag
      ref={ref}
      className={`anim-base anim-${animation}${isVisible ? ' anim-visible' : ''} ${className}`}
      style={{ transitionDelay: delay, ...style }}
    >
      {children}
    </Tag>
  )
}
