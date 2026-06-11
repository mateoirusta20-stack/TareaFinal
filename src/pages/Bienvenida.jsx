import Carrusel from "../components/carrusel/Carrusel";
import Tarjeta from "../components/tarjeta/Tarjeta";
import "../App.css";

function Bienvenida() {
  return (
    <div className="principal">

      <h1 className="titulo">
        dia del trabajo en bolivia
      </h1>

      <div className="menu">

        <a href="/">bienvenida</a>
        <a href="/historia">historia</a>
        <a href="/personajes">personajes</a>
        <a href="/feriado">feriado</a>

      </div>

      <div className="contenido">

        <div className="caja">
          <Carrusel />
        </div>

        <div className="caja">
          <Tarjeta
            titulo="dia del trabajo"
            descripcion="Celebración de los trabajadores en Bolivia."
          />
        </div>

      </div>

      <div className="footer">
        diseñado por Mateo, 2026
      </div>

    </div>
  );
}

export default Bienvenida;