import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import ShopContextProvider from './context/ShopContext';


import "./index.css"; // Tailwind directives honi chahiye isme

ReactDOM.createRoot(document.getElementById("root")).render(

    <BrowserRouter>
      <ShopContextProvider>
        <App />

      </ShopContextProvider>
    </BrowserRouter>

  
);
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import { BrowserRouter } from "react-router-dom";
// import ShopContextProvider from "./context/ShopContext";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <ShopContextProvider>
//         <App />
//       </ShopContextProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// );
