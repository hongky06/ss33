import "./App.css";
import ProductList from "./components/ProductList";
import ShoppingCard from "./components/ShoppingCard";
export default function App() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Shopping Cart</h1>
      </div>
      <div className="row">
        {/* Danh sách sản phẩm */}
        <ProductList />
        {/* Giỏ hàng */}
        <ShoppingCard />
      </div>
    </div>
  );
}
