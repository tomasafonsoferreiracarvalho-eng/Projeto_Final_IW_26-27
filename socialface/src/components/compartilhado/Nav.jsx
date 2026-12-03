function NavBar() {
    return(
        <nav className="px-4 justify between">
            <a href="./frontend/entrada.jsx" className="px-4">Inicio</a>
            <a href="./frontend/vendas/marketplace.jsx" className="px-4">Loja</a>
            <a href="./frontend/conversa/[id]/facemessage.jsx" className="px-4">Mensagens</a>
            <a href="./frontend/conversa/forum.jsx" className="px-4">Fórum</a>
        </nav>
    );


};

export default NavBar;