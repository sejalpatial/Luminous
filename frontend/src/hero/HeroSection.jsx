import { useSyncExternalStore } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import FloatingProduct from './FloatingProduct'
import { products } from './products'
import './hero.css'

const smallScreen = window.matchMedia('(max-width: 699px)')
function subscribe(update) {
  smallScreen.addEventListener('change', update)
  return () => smallScreen.removeEventListener('change', update)
}

const rise = {
  hidden: { opacity: 0, y: 32 },
  visible: delay => ({
    opacity: 1, y: 0, transition: { delay, duration: .8, ease: [.2, .8, .2, 1] },
  }),
}

function BubbleBackdrop({ progress, still, mobile }) {
  const far = useTransform(progress, [0, 1], ['0%', '6%'])
  const middle = useTransform(progress, [0, 1], [0, mobile ? -38 : -112])
  const near = useTransform(progress, [0, 1], [0, mobile ? -74 : -238])

  return (
    <div className="bubble-backdrop">
      <motion.div className="serum-field" style={still ? undefined : { y: far }} />
      <motion.div className="bubbles bubbles-middle" style={still ? undefined : { y: middle }} />
      <motion.div className="bubbles bubbles-near" style={still ? undefined : { y: near }} />
    </div>
  )
}

export default function HeroSection() {
  const still = useReducedMotion()
  const mobile = useSyncExternalStore(subscribe, () => smallScreen.matches)
  const { scrollY } = useScroll()
  const scrollYProgress = useTransform(scrollY, [0, 760], [0, 1])

  return (
    <section className="campaign" aria-labelledby="campaign-title">
      <div className="campaign-stage" aria-hidden="true">
        <BubbleBackdrop progress={scrollYProgress} still={still} mobile={mobile} />
        {products.filter(product => !mobile || !product.desktopOnly).map(product => (
          <FloatingProduct key={product.id} product={product}
            progress={scrollYProgress} still={still} mobile={mobile} />
        ))}
      </div>
      <motion.div className="campaign-copy" initial={still ? false : 'hidden'} animate="visible">
        <h1 id="campaign-title">
          <motion.span variants={rise} custom={.08}>Clarity for your </motion.span>
          <motion.span variants={rise} custom={.24}><em>skincare</em> choices.</motion.span>
        </h1>
        <motion.p variants={rise} custom={.62}>
          Discover skincare through independent experiences, transparent evidence and personalised insights.
        </motion.p>
        <motion.div className="campaign-actions" variants={rise} custom={.88}>
          <Link to="/find-my-match">Find My Match <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link to="/explore">Explore Products</Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
