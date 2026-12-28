import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import Button from './components/Button'
import Container from './components/Container'
import Input from './components/Input'
import { categories } from './categories/categories'

export function Page({ title, children, links = [] }) {
  return (
    <Container>
      <div className="py-section">
        <p className="caption text-forest">Luméra &nbsp; / &nbsp; Preview</p>
        <h1 className="my-6 text-display leading-none tracking-tight">{title}</h1>
        <div className="max-w-2xl text-muted">{children}</div>
        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-x-8">
            {links.map(([to, label]) => (
              <Link key={to} to={to} className="inline-flex min-h-12 items-center gap-2 font-medium text-forest underline underline-offset-4 hover:text-charcoal">
                {label}<ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </Container>
  )
}

export function Explore() {
  const links = categories.map(({ to, name }) => [to, name])
  return <Page title="Explore" links={links}>Choose a category to preview its page.</Page>
}

export function Category() {
  const { category } = useParams()
  const name = categories.find(item => item.id === category.toLowerCase())?.name
  return (
    <Page title={name ?? category} links={[['/explore', 'All categories'], ['/product/demo', 'Preview product page']]}>
      Category listings are unavailable in this preview.
    </Page>
  )
}

export function Product() {
  const { id } = useParams()
  return (
    <Page title="Product details" links={[['/compare', 'Compare']]}>
      URL identifier: <bdi>{id}</bdi>. Product data is unavailable.
    </Page>
  )
}

export function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''

  function submit(event) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('q').trim()
    setParams(value ? { q: value } : {})
  }

  return (
    <Page title="Search">
      <form role="search" onSubmit={submit} className="grid gap-4">
        <Input key={query} name="q" defaultValue={query} label="Search term"
          hint="Preview only. Your term appears in the URL. Catalogue search is unavailable." />
        <div><Button type="submit">Preview search</Button></div>
      </form>
      {query && <p className="mt-6">Search term: <bdi>{query}</bdi></p>}
    </Page>
  )
}
