// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';

// import About from './pages/About';
// import Contact from './pages/Contact';


 // ✅ Added missing import




 // function App() {
 //   return (
//     <div className='px-4 sm:px-[5vw] md:px-[7vw] ld:px-[9vw]'>
//       <Navbar />
//       <Routes>

//        


//         
//         
//        
//         
//       </Routes>
//     </div>
//   );
// }

//        
// export default App;
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Colection from './pages/Colection';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Placeorder from './pages/Placeorder';
import Order from './pages/Order';
import Footer from './component/Footer';
import SeachBar from './component/SeachBar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 


const App = () => {
  return (
    <div className="px-4">
      <ToastContainer />
      <Navbar />
      <SeachBar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path='/Order' element={<Order />} />
        <Route path='/Placeorder' element={<Placeorder />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Cart' element={<Cart />} />
        <Route path='/Product/:productId' element={<Product />} />
        <Route path='/Colection' element={<Colection />} />
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Colection from './pages/Colection';


// const App = () => {
//   return (
//     <div>
//       <Routes>
//         <Route path="/Colection" element={<Colection />} />
//       </Routes>
//     </div>
//   );
// };

// export default App;
