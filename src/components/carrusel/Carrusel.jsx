function Carrusel() {
  return (
    <div id="carouselExample" className="carousel slide">

      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="/hombre.jpg"
            className="d-block w-100"
            alt="Hombre trabajando"
          />
        </div>

        <div className="carousel-item">
          <img
            src="/images.png"
            className="d-block w-100"
            alt="Trabajo"
          />
        </div>

        <div className="carousel-item">
          <img
            src="/mano.jpg"
            className="d-block w-100"
            alt="Mano"
          />
        </div>

      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span
          className="carousel-control-prev-icon"
          aria-hidden="true"
        ></span>

        <span className="visually-hidden">
          Previous
        </span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span
          className="carousel-control-next-icon"
          aria-hidden="true"
        ></span>

        <span className="visually-hidden">
          Next
        </span>
      </button>

    </div>
  );
}

export default Carrusel;