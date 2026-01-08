import Shop from './Components/Shop/Shop';
import Header from "./Components/Header/Header";
import Product from "./Components/Product/Product";
import CartContextProvider from "./store/shopping-cart";
import { DUMMY_PRODUCTS } from './store/dummy-products';

function App() {
  return (
    <CartContextProvider>
      <Header />
      <Shop>
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </Shop>
    </CartContextProvider>
  );
}

export default App;
