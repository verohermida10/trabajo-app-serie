import "./App.css";
import { useState, useEffect } from "react";

const imagenDefault =
  "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";

function App() {
  const [nombre, setNombre] = useState("");
  const [genero, setGenero] = useState("");

  const [series, setSeries] = useState(() => {
    const data = localStorage.getItem("series");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("series", JSON.stringify(series));
  }, [series]);

  const agregarSerie = () => {
    if (!nombre || !genero) return;

    const nuevaSerie = {
      nombre,
      genero,
      estado: "Pendiente",
      imagen: imagenDefault,
    };

    setSeries([...series, nuevaSerie]);
    setNombre("");
    setGenero("");
  };

  const cambiarEstado = (index) => {
    const nuevasSeries = [...series];

    nuevasSeries[index].estado =
      nuevasSeries[index].estado === "Pendiente" ? "Vista" : "Pendiente";

    setSeries(nuevasSeries);
  };

  const eliminarSerie = (index) => {
    const nuevasSeries = series.filter((_, i) => i !== index);
    setSeries(nuevasSeries);
  };

  const agregarImagen = (index, url) => {
    const nuevasSeries = [...series];
    nuevasSeries[index].imagen = url;
    setSeries(nuevasSeries);
  };

  return (
    <div>
      <h2>Series</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="text"
        placeholder="Género"
        value={genero}
        onChange={(e) => setGenero(e.target.value)}
      />

      <button onClick={agregarSerie}>Agregar</button>

      <hr />

      <div className="contenedor">
        {series.map((serie, index) => (
          <div className="card" key={index}>
            <img src={serie.imagen} alt={serie.nombre} width="150" />

            <h3>{serie.nombre}</h3>
            <p>Género: {serie.genero}</p>
            <p>Estado: {serie.estado}</p>

            <button onClick={() => cambiarEstado(index)}>
              Cambiar estado
            </button>

            <button onClick={() => eliminarSerie(index)}>
              Eliminar
            </button>

            <input
              type="text"
              placeholder="URL de imagen"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  agregarImagen(index, e.target.value);
                  e.target.value = "";
                }
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;