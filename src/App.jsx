import { FaHouseUser } from "react-icons/fa";
import "./index.css";
import { FaCircleInfo } from "react-icons/fa6";
import { MdHomeRepairService } from "react-icons/md";
import { RiContactsBook3Fill } from "react-icons/ri";
import NavBar from "./compnenst/NavBar/NavBar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Service from "./pages/Service";
import Footer from "./compnenst/Footer/Footer";


function App() {
  const NavItems = [
    { icon: <FaHouseUser />, content: "Home", path: "/" },
    { icon: <FaCircleInfo />, content: "About", path: "/about" },
    { icon: <MdHomeRepairService />, content: "Service", path: "/service" },
    { icon: <RiContactsBook3Fill />, content: "Contact", path: "/contact" },
  ];

  return (
    <>
      <NavBar title="Trippy" items={NavItems} btn="Sing Up" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;
