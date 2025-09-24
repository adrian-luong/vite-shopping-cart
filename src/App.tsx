import './App.css'
import ShopTable from './components/ShopTable'
import CartTable from './components/CartTable'

function App() {
  return (
    <main style={{ display: 'flex', alignItems: 'flex-start' }}>
      <ShopTable />
      <CartTable />
    </main>
  )
}

export default App
