import React, { useState } from "react";

function Stock({ agregarAlCarrito }) {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  // ✅ Nuevo estado para el mensaje
  const [mensaje, setMensaje] = useState("");

  // ✅ Función para manejar el agregado y mostrar mensaje
  const manejarAgregar = (producto) => {
    agregarAlCarrito(producto); // llama a la función original
    setMensaje(`✅ ${producto.nombre} agregado al carrito`);

    // desaparece luego de 3 segundos
    setTimeout(() => setMensaje(""), 3000);
  };

  // Productos organizados por categoría
  const productos = {
    herramientas: [
      { id: 1, nombre: "Pala de Jardín", precio: 4500, stock: 10, imagen: "/IMG/imagen1.jpg" },
      { id: 2, nombre: "Regadera Metálica", precio: 6000, stock: 5, imagen: "/IMG/imagen2.png" },
    ],
    semillas: [
      { id: 3, nombre: "Semillas de Tomate", precio: 1500, stock: 20, imagen: "/IMG/imagen3.jpg" },
      { id: 4, nombre: "Semillas de Lechuga", precio: 1200, stock: 15, imagen: "/IMG/imagen1.jpg" },
    ],
    fertilizantes: [
      { id: 5, nombre: "Fertilizante Orgánico", precio: 3500, stock: 8, imagen: "/IMG/imagen3.jpg" },
      { id: 6, nombre: "Compost Natural", precio: 2800, stock: 10, imagen: "/IMG/imagen2.png" },
    ],
    frutasVerduras: [
      { id: 7, nombre: "Plantín de Tomate", precio: 2000, stock: 12, imagen: "/IMG/imagen1.jpg" },
      { id: 8, nombre: "Plantín de Acelga", precio: 1800, stock: 7, imagen: "/IMG/imagen3.jpg" },
    ],
  };

  // Si no se ha elegido categoría, muestra las 4 opciones
  if (!categoriaSeleccionada) {
    return (
      <section className="stock-seccion">
        <h1>🪴 Categorías de Productos</h1>
        <div className="categorias-grid">
          <div className="categoria-card" onClick={() => setCategoriaSeleccionada("herramientas")}>
            🧰 <h3>Herramientas</h3>
          </div>
          <div className="categoria-card" onClick={() => setCategoriaSeleccionada("semillas")}>
            🌱 <h3>Semillas</h3>
          </div>
          <div className="categoria-card" onClick={() => setCategoriaSeleccionada("fertilizantes")}>
            🌿 <h3>Fertilizantes</h3>
          </div>
          <div className="categoria-card" onClick={() => setCategoriaSeleccionada("frutasVerduras")}>
            🍅 <h3>Frutas y Verduras</h3>
          </div>
        </div>
      </section>
    );
  }

  // Si ya seleccionó una categoría, muestra los productos
  return (
    <section className="stock-seccion">
      <button className="btn-volver" onClick={() => setCategoriaSeleccionada(null)}>
        ← Volver a categorías
      </button>
      <h1>🌿 {categoriaSeleccionada.toUpperCase()}</h1>
      {mensaje && <div className="mensaje-agregado">{mensaje}</div>}
        <div className="stock-lista"></div>


      <div className="stock-lista">
        {productos[categoriaSeleccionada].map((p) => (
          <div key={p.id} className="producto-card">
            <img src={p.imagen} alt={p.nombre} className="producto-img" />
            <h3>{p.nombre}</h3>
            <p>💰 Precio: ${p.precio}</p>
            <p>📦 Stock: {p.stock}</p>
            <button className="btn-agregar" onClick={() => manejarAgregar(p)}>
  Agregar al carrito
</button>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Stock;
