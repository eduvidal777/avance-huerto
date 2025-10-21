import React from "react";
import Carrusel from "./carrusel";


function Menu() {
  return (
    <section className="menu-principal">
      <div className="menu-texto">
        <h1>🌿 Bienvenido a Huerto Online</h1>
        <p>
          Tu tienda de confianza para productos de huerto:{" "}
          <strong>plantas, semillas, herramientas y más.</strong>
        </p>
        <p>
          Explora nuestro catálogo, aprende sobre el cultivo sostenible y haz
          crecer tu propio huerto desde casa.
        </p>

        {/* Imagen decorativa o logo */}
        <img
          src="/IMG/logo.jpg"  // 👈 aquí usas tu imagen desde /public/img/
          alt="Logo del huerto online"
          className="menu-imagen"
        />
      </div>

      {/* Carrusel dentro del menú */}
      <div className="menu-carrusel">
        <Carrusel />  

      </div>
    </section>
  );
}

export default Menu;
