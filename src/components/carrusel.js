import React from "react";

function Carrusel() {
  return (
    <div
      id="carouselHuerto"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="2000"  // ⏱️ Cambia cada 3 segundos
    >
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            src="/IMG/imagen1.jpg"
            className="d-block w-100"
            alt="Huerto 1"
          />
        </div>
        <div className="carousel-item">
          <img
            src="/IMG/imagen2.png"
            className="d-block w-100"
            alt="Huerto 2"
          />
        </div>
        <div className="carousel-item">
          <img
            src="/IMG/imagen3.jpg"
            className="d-block w-100"
            alt="Huerto 3"
          />
        </div>
      </div>

      {/* Botones de navegación */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselHuerto"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Anterior</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselHuerto"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Siguiente</span>
      </button>
    </div>
  );
}

export default Carrusel;
