import "./App.css";
import Navbar from "./component/Navbar";
import About from "./component/About";
import Footer from "./component/Footer";
import Home from "./component/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Router>
        <Navbar title="TodoList" />
        <div className="container">
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/about" element={<About />}></Route>
          </Routes>
        </div>
      </Router>

      <Footer />
    </>
  );
}

export default App;
