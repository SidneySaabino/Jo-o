import { Routes, Route } from "react-router-dom";
import Login from "./login";
import Cadastro from "./Cadastro";
import Produtos from "./Produtos";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/produtos" element={<Produtos />} />
    </Routes>
  );
}