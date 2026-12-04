import { m } from 'framer-motion';

/** Subtle fade-up on first view. Disabled automatically for prefers-reduced-motion (see MotionConfig). */
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
