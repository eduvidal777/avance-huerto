import React from "react";

function Carrito({ carrito, setCarrito, eliminarDelCarrito }) {
  // 👉 Aumentar cantidad
  const aumentar = (id) => {
    setCarrito(
      carrito.map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  };

  // 👉 Disminuir cantidad
  const disminuir = (id) => {
    setCarrito(
      carrito
        .map((item) =>
          item.id === id && item.cantidad > 1
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  // 👉 Calcular total
  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  return (
    <section className="carrito-seccion">
      <h1>🛒 Tu Carrito</h1>

      {/* Si está vacío */}
      {carrito.length === 0 ? (
        <p className="carrito-vacio">Tu carrito está vacío 🌱</p>
      ) : (
        <div className="carrito-lista">
          {carrito.map((item) => (
            <div key={item.id} className="carrito-item">
              <div className="carrito-detalles">
                <h3>{item.nombre}</h3>
                <p>💰 Precio: ${item.precio}</p>
                <p>📦 Cantidad: {item.cantidad}</p>
                <p>Subtotal: ${item.precio * item.cantidad}</p>
              </div>

              <div className="carrito-botones">
                <button onClick={() => aumentar(item.id)}>+</button>
                <button onClick={() => disminuir(item.id)}>-</button>
                <button onClick={() => eliminarDelCarrito(item.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="carrito-total">Total: ${total}</h2>
    </section>
  );
}

export default Carrito;
