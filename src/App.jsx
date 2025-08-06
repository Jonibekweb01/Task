import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import IncomesPage from "./pages/IncomesPage";
import OrdersPage from "./pages/OrdersPage";
import SalesPage from "./pages/SalesPage";
import StocksPage from "./pages/StocksPage";

function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-100 flex gap-4">
        <NavLink to="/sales">Продажи</NavLink>
        <NavLink to="/orders">Заказы</NavLink>
        <NavLink to="/stocks">Склады</NavLink>
        <NavLink to="/incomes">Доходы</NavLink>
      </nav>
      <Routes>
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/stocks" element={<StocksPage />} />
        <Route path="/incomes" element={<IncomesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
