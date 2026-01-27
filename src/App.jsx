import Navbar from "./componentes/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cursos from "./componentes/secciones/Cursos.jsx";
import Home from "./componentes/secciones/Home.jsx";
import About from "./componentes/secciones/About.jsx";
import Offer from "./componentes/secciones/Offer.jsx";
import Login from "./componentes/secciones/Login.jsx";
import Policies from "./componentes/secciones/Policies.jsx";

const App = () => {
  return (
    <div className="overflow-x-hidden">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Cursos />} />
          <Route path="/offer" element={<Offer />} />
          <Route path="/login" element={<Login />} />
          <Route path="/policies" element={<Policies />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};
export default App;
