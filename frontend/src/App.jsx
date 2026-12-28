import { Route, Routes } from 'react-router'
import MainLayout from './MainLayout'
import HeroSection from './hero/HeroSection'
import StorytellingSection from './story/StorytellingSection'
import CategorySection from './categories/CategorySection'
import DesignSystem from './DesignSystem'
import { Category, Explore, Page, Product, Search } from './Pages'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={
          <>
            <HeroSection />
            <StorytellingSection />
            <CategorySection />
          </>
        } />
        <Route path="explore" element={<Explore />} />
        <Route path="category/:category" element={<Category />} />
        <Route path="search" element={<Search />} />
        <Route path="product/:id" element={<Product />} />
        <Route path="find-my-match" element={
          <Page title="Find My Match" links={[['/recommendations', 'Preview results page']]}>
            The matching questionnaire is in progress.
          </Page>
        } />
        <Route path="recommendations" element={<Page title="Recommendations">No matches are available in this preview.</Page>} />
        <Route path="compare" element={<Page title="Compare">Product comparison is in progress.</Page>} />
        <Route path="community" element={
          <Page title="Community" links={[['/review/new', 'Preview review page']]}>
            Community reviews are coming later.
          </Page>
        } />
        <Route path="review/new" element={<Page title="Write a review">Review submissions are unavailable.</Page>} />
        <Route path="wishlist" element={<Page title="Wishlist">Saving products is unavailable.</Page>} />
        <Route path="profile" element={
          <Page title="Profile" links={[['/login', 'Log in'], ['/register', 'Register']]}>
            Account pages are previews only.
          </Page>
        } />
        <Route path="login" element={<Page title="Log in">Sign-in is unavailable.</Page>} />
        <Route path="register" element={<Page title="Register">Registration is unavailable.</Page>} />
        <Route path="design-system" element={<DesignSystem />} />
        <Route path="*" element={<Page title="404 — Page not found" links={[['/', 'Back home']]}>Check the address or return home.</Page>} />
      </Route>
    </Routes>
  )
}
