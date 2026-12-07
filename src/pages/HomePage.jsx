import ContactSection from '../components/ContactSection'
import Hero from '../components/Hero'
import LicenceQrStrip from '../components/LicenceQrStrip'
import MedicineStockSection from '../components/MedicineStockSection'
import ProductCategories from '../components/ProductCategories'

function HomePage({ selectedCategory, onSelectCategory }) {
  return (
    <>
      <Hero />
      <LicenceQrStrip />
      <ProductCategories
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
      <MedicineStockSection />
      <ContactSection />
    </>
  )
}

export default HomePage
