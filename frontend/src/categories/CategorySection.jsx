import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { categories } from './categories'
import './categories.css'

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .72, ease: [.22, .72, .2, 1] } },
}

function CategoryCard({ category, near }) {
  const { name, image, alt, description, to } = category
  return (
    <motion.li variants={rise}>
      <Link to={to} aria-label={'Explore ' + name} className="category-card">
        <div className="category-photo">
          <img src={image} alt={alt} width="810" height="1080" loading={near ? 'eager' : 'lazy'} />
        </div>
        <h3>{name}<ArrowUpRight aria-hidden="true" strokeWidth={1.4} /></h3>
        <p>{description}</p>
      </Link>
    </motion.li>
  )
}

function CategoryCarousel({ still }) {
  const rail = useRef(null)
  // Prepare the offscreen end of the gallery before the first swipe.
  const near = useInView(rail, { once: true, margin: '400px 0px' })
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const list = rail.current
    function updateEdges() {
      setAtStart(list.scrollLeft <= 1)
      setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1)
    }
    const observer = new ResizeObserver(updateEdges)
    observer.observe(list)
    list.addEventListener('scroll', updateEdges)
    updateEdges()
    return () => {
      observer.disconnect()
      list.removeEventListener('scroll', updateEdges)
    }
  }, [])

  function move(direction) {
    const list = rail.current
    // Measure the actual spacing so the controls follow the responsive CSS.
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft
    list.scrollBy({ left: direction * step, behavior: still ? 'instant' : 'smooth' })
  }

  function showFocusedCard(event) {
    // Browsers can leave a tabbed link visible only as a narrow sliver.
    const list = rail.current.getBoundingClientRect()
    const card = event.target.getBoundingClientRect()
    if (card.left < list.left || card.right > list.right) {
      event.target.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'instant' })
    }
  }

  return (
    <>
      <div className="category-controls">
        <Link to="/explore">Browse All Categories</Link>
        <button type="button" aria-label="Previous category" aria-controls="category-list"
          disabled={atStart} onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></button>
        <button type="button" aria-label="Next category" aria-controls="category-list"
          disabled={atEnd} onClick={() => move(1)}><ArrowRight aria-hidden="true" /></button>
      </div>
      <motion.ul ref={rail} id="category-list" aria-label="Skincare categories" onFocus={showFocusedCard}
        initial={still ? false : 'hidden'} whileInView="visible" viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: .1 } } }}>
        {categories.map(category => <CategoryCard key={category.id} category={category} near={near} />)}
      </motion.ul>
    </>
  )
}

export default function CategorySection() {
  const still = useReducedMotion()
  return (
    <section className="category-gallery" aria-labelledby="discovery-heading">
      <motion.div initial={still ? false : 'hidden'} whileInView="visible" viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: .18 } } }}>
        <h2 id="discovery-heading">
          <motion.span variants={{ ...rise, hidden: { opacity: 0, y: '100%' } }}>
            Discover your next <em>skincare favourite.</em>
          </motion.span>
        </h2>
        <motion.p variants={rise}>Explore skincare by category, at your own pace.</motion.p>
      </motion.div>
      <CategoryCarousel still={still} />
    </section>
  )
}
