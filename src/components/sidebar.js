import React from "react";

function Sidebar({ setPaginaActual }) {
  return (
    <aside className="sidebar">
      <h2>🌿 Huerto Online</h2>
      <nav>
        <ul>
          <li onClick={() => setPaginaActual("menu")}>inicio</li>
          <li onClick={() => setPaginaActual("stock")}>stock y Precios</li>
          <li onClick={() => setPaginaActual("informacion")}>
            Información y Cuidados
          </li>
          <li onClick={() => setPaginaActual("noticias")}>noticias</li>
          <li onClick={() => setPaginaActual("productos")}>productos</li>
          <li onClick={() => setPaginaActual("registro")}>registro</li>
          <li onClick={() => setPaginaActual("carrito")}>carrito</li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
