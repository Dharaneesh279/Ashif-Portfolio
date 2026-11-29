import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import SmoothScroll from "./components/smoothScroll/smoothScroll";
import Intro from "./components/intro/intro";

const App = () => {
  return (
    <HashRouter>
      <Intro/>
      <SmoothScroll>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </SmoothScroll>
    </HashRouter>
  );
};

export default App;