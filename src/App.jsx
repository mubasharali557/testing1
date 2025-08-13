// //  import React from "react";
// //  import Header from "./components/Header";
// //  import { BrowserRouter, Routes, Route } from "react-router-dom";
// //  import Footer from "./components/Footer";
// //  import Home from "./page/Home";
// // import Login from "./page/Login";
// // import MyCart from "./page/Mycart";
// // import Contact from "./page/Contact";
// //  function App() {
// //    return (
// //      <div>
// //        <BrowserRouter>
// //          <Header />
// //                 <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/login" element={<Login/>} />
// //          <Route path="/contact" element={<Contact />} />
// //           <Route path="/cart" element={<MyCart/>}/>

// //         </Routes>
// //          <Footer />
// //        </BrowserRouter>
// //      </div>
// //    );
// //  }

// //  export default App;







// // // import React from "react";
// // // import Header from "./components/Header";
// // // import Footer from "./components/Footer";
// // // import Home from "./page/Home";
// // // import { BrowserRouter, Routes, Route } from "react-router-dom";

// // // function App() {
// // //   return (
// // //     <div>
// // //       <BrowserRouter>
// // //         <Header />

       

// // //         <Footer />
// // //       </BrowserRouter>
// // //     </div>
// // //   );
// // // }

// // // export default App;


// import React from "react";
// import Header from "./components/Header";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Footer from "./components/Footer";
// import Home from "./page/Home";
// import Login from "./page/Login";
// import MyCart from "./page/Mycart";
// import Contact from "./page/Contact";
// import Shop from "./page/Shop"; 
// import About from "./pages/About";

// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Header />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/cart" element={<MyCart />} />
//           <Route path="/shop" element={<Shop />} /> 
//           <Route path="/about" element={<About />} />
//         </Routes>
//         <Footer />
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;
import React from "react";
import Header from "./components/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Home from "./page/Home";
import Login from "./page/Login";
import MyCart from "./page/Mycart";
import Contact from "./page/Contact";
import Shop from "./page/Shop";
import About from "./page/About"; 
import Watches from "./page/Watches";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<MyCart />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/Watches" element={<Watches/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
