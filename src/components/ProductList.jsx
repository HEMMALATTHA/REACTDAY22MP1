import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Headphones", price: 100 },
  { id: 3, name: "Phone", price: 500 },
];

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>🛍️ Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "10px" }}>
            {p.name} - ${p.price}
            <button
              onClick={() => dispatch(addToCart(p))}
              style={{ marginLeft: "10px" }}
            >
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
