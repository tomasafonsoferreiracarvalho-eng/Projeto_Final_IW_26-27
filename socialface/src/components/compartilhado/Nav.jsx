import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="px-4 flex justify-between">
      <Link to="./frontend/" className="px-4">Início</Link>
      <Link to="./frontend/vendas" className="px-4">Loja</Link>
      <Link to="./frontend/conversa/[id]" className="px-4">Mensagens</Link>
      <Link to="./frontend/conversa" className="px-4">Fórum</Link>
    </nav>
  );
}

export default NavBar;