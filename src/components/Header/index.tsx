import './header.css';


export function Header() {
  return (
    <header className="header">
      <a className="header-title" href="#inicio">Thiago Velozo</a>
      <nav className="header-nav">
        <ul>
          <li><a href="#inicio">Início</a></li>
          <li><a href="#especialidades">Especialidades</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}