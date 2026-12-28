import { motion, useTransform } from 'motion/react'

export default function FloatingProduct({ product, progress, still, mobile }) {
  const { id, src, depth, left, top, size, angle, delay, duration, rise, lift, tilt, scroll } = product
  const x = useTransform(progress, [0, 1], [0, scroll.x])
  const y = useTransform(progress, [0, 1], [0, scroll.y])
  const rotate = useTransform(progress, [0, 1], [0, scroll.turn])
  const scale = useTransform(progress, [0, 1], [1, scroll.scale])

  return (
    <div className="packshot" data-item={id} data-depth={depth} style={{
      '--left': left + '%', '--top': top + '%', '--size': size, '--angle': angle + 'deg',
    }}>
      <motion.div style={still || mobile ? undefined : { x, y, rotate, scale }}>
        <motion.div
          initial={still ? false : { opacity: 0, y: mobile ? rise * .18 : rise }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: mobile ? .75 : 1.25, ease: [.22, .72, .22, 1] }}>
          <motion.img src={src} alt="" draggable={false} fetchPriority={depth === 'near' ? 'high' : 'auto'}
            animate={{ y: 0, rotate: 0 }}
            whileInView={still ? undefined : {
              y: [0, mobile ? -lift * .32 : -lift, 0],
              rotate: [0, mobile ? tilt * .3 : tilt, 0],
              transition: { duration, repeat: Infinity, ease: 'easeInOut', delay: -duration * delay },
            }}
            transition={{ duration: 0 }} />
        </motion.div>
      </motion.div>
    </div>
  )
}
