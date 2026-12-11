/* import './styles/module2.css'
import Header from './components/module2/Header'
import Main from './components/module2/Main'
import Footer from './components/module2/Footer' */

// import './styles/module3_sass.scss' 
// import Header from './components/module3_sass/Header'
// import Main from './components/module3_sass/Main'
// import Footer from './components/module3_sass/Footer'

/* //Пропсы (props) — это способ передачи данных от родительского компонента к дочернему. 

import ProductList from './components/module4_useState/ProductList'
import Cart from './components/module4_useState/Cart'
import FilterCategory from './components/module4_useState/CategoryFilter'

import { useState } from 'react';

function App() {
  const productsData = [
    { id: 1, name: 'Книга', price: 500, category: 'Книги' },
    { id: 2, name: 'Футболка', price: 1500, category: 'Одежда' },
    { id: 3, name: 'Наушники', price: 3000, category: 'Электроника' },
    { id: 4, name: 'Штаны', price: 2000, category: 'Одежда' },
    { id: 5, name: 'Телефон', price: 25000, category: 'Электроника' },
  ]
  const [cartItems, setCartItems] = useState([])
  const addToCart = (product) => {
    setCartItems([...cartItems, product])
  }

  const removeFromCart = (productId) => {
    const updatedCartItems = []
    for (let i = 0; i < cartItems.length; i++) {
      if (i !== productId) {
        updatedCartItems.push(cartItems[i])
      }
    }
  setCartItems(updatedCartItems)
  }
  // or using filter: 
  // setCartItems(cartItems.filter((item) => item.id !== productId))
  const [selectedCategory, setSelectedCategory] = useState('Все')
  const filteredProducts = productsData.filter((product) => {
    return selectedCategory === 'Все' || product.category === selectedCategory
  })
 

  return (
    <div>
      <FilterCategory setSelected={setSelectedCategory} />
      <ProductList products={filteredProducts} addToCart={addToCart} />
      <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
    </div>
  )
}
*/


/*//Хуки
import Usetimerbody from './components/module5_hooks/usetimerbody.jsx'
const App = () => {
  return (
    <div>
      <Usetimerbody />
    </div>
  )
}

export default App 
*/

//Todolist 
import Main from './components/module6_todolist/Main.jsx'
import './styles/module6.css'
const App = () => {
  return (
    <div>
      <Main/>
    </div>
  )
}
export default App