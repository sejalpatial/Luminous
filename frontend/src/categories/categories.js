import moisturisers from '../assets/categories/moisturisers.webp'
import sunscreens from '../assets/categories/sunscreens.webp'
import cleansers from '../assets/categories/cleansers.webp'
import serums from '../assets/categories/serums.webp'
import toners from '../assets/categories/toners.webp'

export const categories = [
  {
    name: 'Moisturisers', image: moisturisers,
    alt: 'A swirl of cream in an open sage glass jar',
    description: 'From weightless gels to rich, velvety creams.',
  },
  {
    name: 'Sunscreens', image: sunscreens,
    alt: 'An ivory sunscreen tube in reflected sunlight',
    description: 'Explore matte, dewy and tinted finishes.',
  },
  {
    name: 'Cleansers', image: cleansers,
    alt: 'A glass pump bottle surrounded by delicate foam',
    description: 'Milks, oils and foams for your daily cleanse.',
  },
  {
    name: 'Serums', image: serums,
    alt: 'Golden drops suspended above a glass serum bottle',
    description: 'Compare textures and featured ingredients.',
  },
  {
    name: 'Toners', image: toners,
    alt: 'A translucent green bottle standing in rippling water',
    description: 'Discover watery layers and milky formulas.',
  },
].map(category => {
  const id = category.name.toLowerCase()
  return { ...category, id, to: '/category/' + id }
})
