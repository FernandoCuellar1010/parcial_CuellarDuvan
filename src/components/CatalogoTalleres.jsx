import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config.js";

function CatalogoTalleres({ onSeleccionarTaller }) {
  const [talleres, setTalleres] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const consultarTalleres = async () => {
      try {
        const resultado = await getDocs(collection(db, "talleres"));

        const lista = resultado.docs.map((documento) => ({
          id: documento.id,
          ...documento.data()
        }));

        setTalleres(lista);
      } catch (error) {
        console.error(error);
        setError("Error al consultar los talleres");
      } finally {
        setCargando(false);
      }
    };

    consultarTalleres();
  }, []);

  return (
    <section>
      <h2>Talleres disponibles</h2>

      {cargando && <p>Cargando talleres...</p>}
      {error && <p>{error}</p>}

      {!cargando && talleres.length === 0 && !error && (
        <p>No hay talleres disponibles.</p>
      )}

      {talleres.map((taller) => (
        <div key={taller.id}>
          <h3>{taller.titulos}</h3>
          <p>Instructor: {taller.instructor}</p>
          <p>Horario: {taller.horario}</p>

          <button onClick={() => onSeleccionarTaller(taller)}>
            Seleccionar taller
          </button>

          <hr />
        </div>
      ))}
    </section>
  );
}

export default CatalogoTalleres;