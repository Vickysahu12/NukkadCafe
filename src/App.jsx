import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MenuSection from "./pages/MenuSection";
import About from "./pages/About";
import TestimonialSection from "./pages/Testimonial";
import BookTable from "./pages/BookTable";
import Footer from "./pages/Footer";
import { OurMenu } from "./routerpage/OurMenu";
import Shop from "./routerpage/Shop";
import Gallery from "./routerpage/Gallery";
import Testimonial from "./routerpage/Testimonial";
import BookaTable from "./routerpage/BookaTable";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Landing Page with all sections */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <MenuSection />
              <About />
              <TestimonialSection />
              <BookTable />
              <Footer />
            </>
          }
        />

        {/* Individual Pages */}
        <Route path="/menu" element={<OurMenu />} />
        <Route path="/shop" element={<Shop/>}/>
        <Route path="/about" element={<Gallery />} />
        <Route path="/testimonials" element={<Testimonial />} />
        <Route path="/book-table" element={<BookaTable />} />
      </Routes>
    </Router>
  );
};

export default App;
