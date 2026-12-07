import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import { CartProvider } from './context/CartContext'
import { LanguageProvider } from './context/LanguageContext'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import StockPricePage from './pages/StockPricePage'

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)

  return (
    <LanguageProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F6FBF8] text-slate-800">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      selectedCategory={selectedCategory}
                      onSelectCategory={setSelectedCategory}
                    />
                  }
                />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/stock-price" element={<StockPricePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route
                  path="*"
                  element={
                    <HomePage
                      selectedCategory={selectedCategory}
                      onSelectCategory={setSelectedCategory}
                    />
                  }
                />
              </Routes>
            </main>
            <Footer />
            <CartDrawer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </LanguageProvider>
  )
}

export default App
