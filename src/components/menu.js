import React from "react";
import Carrusel from "./carrusel";

function Menu() {
  return (
    <section className="menu-principal">
      {/* Sección de texto de bienvenida */}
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
      </div>

      {/* Carrusel con imágenes */}
      <div className="menu-carrusel">
        <Carrusel />
      </div>

      {/* Sección informativa inferior */}
      <div className="menu-info">
        <h2>🌱 ¿Por qué elegir Huerto Online?</h2>
        <ul>
          <li>Productos ecológicos y locales 🌎</li>
          <li>Envíos a todo Chile 🚚</li>
          <li>Asesorías para principiantes en cultivo urbano 🪴</li>
          <li>Ofertas exclusivas para clientes registrados 💚</li>
        </ul>
      </div>
    </section>
  );
}

export default Menu;
