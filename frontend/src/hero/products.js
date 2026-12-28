import serum from '../assets/hero/serum.webp'
import jar from '../assets/hero/jar.webp'
import tube from '../assets/hero/tube.webp'
import cream from '../assets/hero/cream.webp'
import cleanser from '../assets/hero/cleanser.webp'
import toner from '../assets/hero/toner.webp'

// Position is the centre in percent. Size is height relative to the stage.
export const products = [
  { id: 'serum', src: serum, depth: 'near', left: 13, top: 36, size: 50, angle: -18,
    delay: .34, rise: 165, duration: 7.4, lift: 15, tilt: -1.6,
    scroll: { x: -105, y: -165, turn: -12, scale: 1.06 } },
  { id: 'jar', src: jar, depth: 'middle', left: 20, top: 81, size: 23, angle: 12,
    delay: .66, rise: 130, duration: 8.6, lift: 10, tilt: 1.15,
    scroll: { x: -76, y: 56, turn: 9, scale: 1.08 } },
  { id: 'tube', src: tube, depth: 'middle', left: 80, top: 17, size: 25, angle: 21,
    delay: .24, rise: 85, duration: 8.1, lift: 8, tilt: 1.35,
    scroll: { x: 52, y: -85, turn: 8, scale: .92 } },
  { id: 'cleanser', src: cleanser, desktopOnly: true, depth: 'near', left: 88, top: 54, size: 48, angle: 13,
    delay: .51, rise: 185, duration: 9.3, lift: 17, tilt: 1.8,
    scroll: { x: 117, y: -135, turn: 11, scale: 1.04 } },
  { id: 'cream', src: cream, depth: 'middle', left: 76, top: 84, size: 17, angle: -10,
    delay: .79, rise: 95, duration: 7.9, lift: 9, tilt: -1.25,
    scroll: { x: 63, y: 72, turn: -8, scale: 1.07 } },
  { id: 'toner', src: toner, desktopOnly: true, depth: 'far', left: 25, top: 13, size: 18, angle: 31,
    delay: .13, rise: 60, duration: 6.9, lift: 6, tilt: -.85,
    scroll: { x: -38, y: -60, turn: -6, scale: .94 } },
]
