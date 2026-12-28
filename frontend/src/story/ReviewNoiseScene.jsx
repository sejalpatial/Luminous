import { useSyncExternalStore } from 'react'
import { motion } from 'motion/react'
import people from '../assets/story/people.webp'
import { opinions } from './opinions'

const roomy = window.matchMedia('(min-width: 64rem) and (min-height: 46rem)')
function subscribe(update) {
  roomy.addEventListener('change', update)
  return () => roomy.removeEventListener('change', update)
}

function OpinionCard({ item, index, layered }) {
  return (
    <li className="opinion-slot" style={layered ? { rotate: item.tilt + 'deg' } : undefined}>
      <motion.div className="opinion"
        animate={{ y: 0 }}
        whileInView={layered ? {
          y: [0, index % 2 ? 3 : -3, 0],
          transition: { repeat: Infinity, duration: 5.8 + index * .46, ease: 'easeInOut' },
        } : undefined}>
        <span>{item.label}</span>
        <q>{item.text}</q>
      </motion.div>
    </li>
  )
}

export default function ReviewNoiseScene({ still }) {
  const wide = useSyncExternalStore(subscribe, () => roomy.matches)
  const layered = wide && !still

  return (
    <div className="story-track" data-layered={layered}>
      <div className="story-scene">
        <div className="story-context">
          <img src={people} width="1774" height="887" loading="lazy" alt="Three adults with different skin tones in soft daylight" />
          <p>A paid post can be sincere. When promotions and personal stories look alike, it’s harder to tell which experiences reflect your own skin and budget.</p>
        </div>
        <p className="story-caption" id="opinion-caption">Illustrative examples of conflicting skincare opinions. <strong>All six are fictional.</strong></p>
        <motion.ul className="opinions" aria-labelledby="opinion-caption"
          initial={still ? false : { opacity: 0, y: -18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: still ? 0 : .45, ease: [.22, .72, .2, 1] }}>
          {opinions.map((item, index) => (
            <OpinionCard key={item.text} item={item} index={index} layered={layered} />
          ))}
        </motion.ul>
      </div>
    </div>
  )
}
