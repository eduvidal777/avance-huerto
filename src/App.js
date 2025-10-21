import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/sidebar";
import Menu from "./components/menu";
import Stock from "./components/stock";
import Carrito from "./components/carrito";
import Noticias from "./components/noticias";
import Productos from "./components/productos";
import Registro from "./components/registro";

import InformacionCuidados from "./components/informacionCuidados";
import 'bootstrap/dist/css/bootstrap.min.css';




function App() {
  const [paginaActual, setPaginaActual] = useState("menu");

  // 🛒 Estado global del carrito
  const [carrito, setCarrito] = useState([]);

  // 👉 Función para agregar producto al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((p) => p.id === producto.id);
      if (existente) {
        // si ya está, aumenta cantidad
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      // si no existe, se agrega nuevo con cantidad = 1
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  // 👉 Función para eliminar producto
  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter((p) => p.id !== id));
  };

  // 👉 Renderizado de vistas
  const renderContenido = () => {
    switch (paginaActual) {
      case "menu":
        return <Menu />;
      case "stock":
        return <Stock agregarAlCarrito={agregarAlCarrito} />;
      case "carrito":
        return (
          <Carrito
            carrito={carrito}
            setCarrito={setCarrito}
            eliminarDelCarrito={eliminarDelCarrito}
          />
        );
      case "registro":
        return <Registro />;

      case "productos":
        return <Productos />;   // 👈 Aquí agregas tu nuevo componente

      case "informacion":
        return <InformacionCuidados />;
        
        
      case "noticias":
      return <Noticias />;    // 👈 Y este también
      
     
        
    default:
      
        return <Menu />;
        
    }
  };

  return (
    <div className="layout">
      <Sidebar setPaginaActual={setPaginaActual} paginaActual={paginaActual} />
      <main className="contenido-principal">{renderContenido()}</main>
    </div>
  );
}

export default App;
