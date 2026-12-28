import { useRef } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import portrait from '../assets/story/portrait.webp'
import serum from '../assets/story/serum.webp'
import ReviewNoiseScene from './ReviewNoiseScene'
import './story.css'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .75, ease: [.2, .7, .25, 1] } },
}

function ProblemStatement({ still }) {
  const scene = useRef(null)
  const { scrollYProgress } = useScroll({ target: scene, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <div className="story-opening" ref={scene}>
      <motion.div className="story-portrait" initial={still ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
        <motion.img src={portrait} loading="lazy" width="1122" height="1402"
          alt="A woman resting her fingertips against her cheek in natural light"
          style={still ? undefined : { y, scale: 1.1 }} />
      </motion.div>
      <motion.div initial={still ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: .2 }}
        variants={{ visible: { transition: { staggerChildren: .16 } } }}>
        <h2 id="story-heading">
          <motion.span variants={reveal}>Everyone has an opinion. </motion.span>
          <motion.em variants={reveal}>Nobody has your skin.</motion.em>
        </h2>
        <motion.p variants={reveal}>You've watched the routines, read the reviews and searched for the perfect product. Yet every recommendation seems to tell a different story.</motion.p>
        <motion.p variants={reveal}>Skincare shouldn't be a guessing game.</motion.p>
      </motion.div>
    </div>
  )
}

const MotionLink = motion.create(Link)
const clarityReveal = {
  hidden: ({ line }) => ({ opacity: 0, y: line ? '105%' : '14px' }),
  visible: ({ delay }) => ({
    opacity: 1, y: 0, transition: { delay, duration: .95, ease: [.22, .72, .2, 1] },
  }),
}

function ClarityScene({ still }) {
  return (
    <div className="story-clarity">
      <img loading="lazy" src={serum} width="1672" height="941" alt="" />
      <motion.div initial={still ? false : 'hidden'} whileInView="visible"
        viewport={{ once: true, amount: .2 }}>
        <h2>
          <span className="line-mask"><motion.span variants={clarityReveal} custom={{ line: true, delay: 0 }}>Less noise. </motion.span></span>
          <span className="line-mask"><motion.em variants={clarityReveal} custom={{ line: true, delay: .2 }}>More clarity.</motion.em></span>
        </h2>
        <motion.p variants={clarityReveal} custom={{ delay: .55 }}>Explore skincare through real experiences, transparent evidence and your unique preferences.</motion.p>
        <motion.p variants={clarityReveal} custom={{ delay: .7 }}>Luméra aims to show which reviews support a suggestion and where experiences differ.</motion.p>
        <MotionLink variants={clarityReveal} custom={{ delay: .9 }} className="inline-flex min-h-control items-center gap-4 rounded-control bg-forest px-6 text-sm font-medium text-ivory hover:bg-charcoal" to="/find-my-match">
          Find My Match <ArrowRight size={17} aria-hidden="true" />
        </MotionLink>
      </motion.div>
    </div>
  )
}

export default function StorytellingSection() {
  const still = useReducedMotion()
  return (
    <section className="story" aria-labelledby="story-heading">
      <ProblemStatement still={still} />
      <ReviewNoiseScene still={still} />
      <ClarityScene still={still} />
    </section>
  )
}
