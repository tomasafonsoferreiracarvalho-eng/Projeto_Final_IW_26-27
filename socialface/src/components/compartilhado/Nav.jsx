import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="px-4 flex justify-between">
      <Link to="/" className="px-4">Início</Link>
      <Link to="/loja" className="px-4">Loja</Link>
      <Link to="/mensagens/1" className="px-4">Mensagens</Link>
      <Link to="/forum" className="px-4">Fórum</Link>
    </nav>
  );
}

export default NavBar;