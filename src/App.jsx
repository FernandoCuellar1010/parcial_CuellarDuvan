import { useState } from "react";
import CatalogoTalleres from "./components/CatalogoTalleres.jsx";
import FichaInscripcion from "./components/FichaInscripcion.jsx";

function App() {
  const [tallerSeleccionado, setTallerSeleccionado] = useState(null);

  return (
    <div>
      <h1>Bienestar Universitario</h1>
      <p>Inscripción a actividades extracurriculares</p>

      <CatalogoTalleres
        onSeleccionarTaller={setTallerSeleccionado}
      />

      <hr />

      <FichaInscripcion
        tallerSeleccionado={tallerSeleccionado}
      />
    </div>
  );
}

export default App;