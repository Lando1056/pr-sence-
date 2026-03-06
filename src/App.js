import logo from './logo.svg';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './Home';
import Cart from './Cart';
import { CartProvider } from "react-use-cart";
// import Pageback from './Pageback';

// const Accueil = () => (
function App() {
  return (
  <CartProvider>
    <Home />
    <Cart />
  </CartProvider>
);

// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
//           <div className="container">
//             <div className="navbar-nav">
//               <Link className="nav-link" to="/">Boutique</Link>
//               <Link className="nav-link" to="/api-data">Profil Backend</Link>
//             </div>
//           </div>
//         </nav>

//         <div className="container">
//           <Routes>
//             <Route path="/" element={<Accueil />} />
//             <Route path="/api-data" element={<Pageback />} />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
}

export default App;