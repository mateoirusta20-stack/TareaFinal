import { Link } from "react-router-dom";

function Navegador() {
  return (
    <div className="menu">

      <Link to="/">Bienvenida</Link>

      <Link to="/historia">Historia</Link>

      <Link to="/personajes">Personajes</Link>

      <Link to="/feriado">Feriado</Link>

    </div>
  );
}

export default Navegador;