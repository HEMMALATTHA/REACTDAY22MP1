import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Shopping Cart App 🛒</h1>
      <ProductList />
      <hr />
      <Cart />
    </div>
  );
}
