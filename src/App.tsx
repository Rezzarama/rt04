import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Dawis1 from "./pages/Dawis1";
import Dawis2 from "./pages/Dawis2";
import Dawis3 from "./pages/Dawis3";
import Dawis4 from "./pages/Dawis4";
import Dawis5 from "./pages/Dawis5";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dawis-1" element={<Dawis1 />} />
          <Route path="/dawis-2" element={<Dawis2 />} />
          <Route path="/dawis-3" element={<Dawis3 />} />
          <Route path="/dawis-4" element={<Dawis4 />} />
          <Route path="/dawis-5" element={<Dawis5 />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
