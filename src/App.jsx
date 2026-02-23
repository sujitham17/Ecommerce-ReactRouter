import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Fashion from "./pages/Fashion";
import Electronics from "./pages/Electronics";
import Groceries from "./pages/Groceries";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Fashion />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/groceries" element={<Groceries />} />
      </Routes>
    </>
  );
}

export default App;