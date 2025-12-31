
import './styles/app.scss'
import { useState } from 'react'

import { mergeInventory } from './utils/mergeInventory'
import { priceList, productList } from './data/rawData'
import type { InventoryModel, ProductModel } from './types/model.types'
import type { Tab } from './types/tabbing.types'
import type { AppDispatch, RootState } from './store/store'

import CategoryTabs from './components/catalog/CategoryTabs'
import ProductCards from './components/catalog/ProductCards'
import { ShoppingCart } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'
import { openCartSideBar } from './store/cartSlice'
import CartSidebar from './components/cart/CartSidebar'


function App() {
  const [activeTab, setActiveTab] = useState<Tab>('ALL')
  const dispatch: AppDispatch = useDispatch()
  const totalProductCheckout = useSelector((state: RootState) => state.cart.items.reduce((total, item) => total + item.quantity, 0));


  const inventory = mergeInventory(productList, priceList)
  const tabbing: Tab[] = ['ALL', ...Object.keys(inventory) as (keyof InventoryModel)[]]

  let productsToShow: ProductModel[] = []

  if (activeTab === 'ALL') {
    productsToShow = Object.values(inventory).flat()
  } else {
    productsToShow = inventory[activeTab] || []
  }

  return (
    <main className='container'>
      <h1>Catalogue</h1>

      <CategoryTabs tabs={tabbing} activeTab={activeTab} onChange={setActiveTab} />
      <ProductCards products={productsToShow} />

      <button className='cart-button' onClick={() => dispatch(openCartSideBar())}>
        <ShoppingCart />
        {totalProductCheckout > 0 && (
          <span className='cart-badge'>{totalProductCheckout}</span>
        )}
      </button>

      <CartSidebar />


    </main>
  )
}

export default App
