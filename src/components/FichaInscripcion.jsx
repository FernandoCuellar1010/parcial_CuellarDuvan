
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config.js";

function FichaInscripcion({ tallerSeleccionado }) {
  const [participante, setParticipante] = useState("");
  const [programaAcademico, setProgramaAcademico] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);

  const guardarInscripcion = async (e) => {
    e.preventDefault();

    if (!tallerSeleccionado) {
      setMensaje("Debes seleccionar un taller.");
      return;
    }

    if (
      !participante.trim() ||
      !programaAcademico.trim() ||
      !telefono.trim()
    ) {
      setMensaje("Completa todos los campos.");
      return;
    }

    setGuardando(true);
    setMensaje("");

    try {
      await addDoc(collection(db, "inscripciones_talleres"), {
        tallerTitulo: tallerSeleccionado.titulos,
        instructor: tallerSeleccionado.instructor,
        participante: participante.trim(),
        programaAcademico: programaAcademico.trim(),
        telefono: telefono.trim()
      });

      setMensaje("¡Inscripción realizada correctamente!");

      setParticipante("");
      setProgramaAcademico("");
      setTelefono("");

    } catch (error) {
      console.error("Error al guardar:", error);
      setMensaje("Error al guardar la inscripción.");
    } finally {
      setGuardando(false);
    }
  };

  if (!tallerSeleccionado) {
    return (
      <section>
        <h2>Ficha de inscripción</h2>
        <p>Primero selecciona un taller del catálogo.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Ficha de inscripción</h2>

      <h3>Taller seleccionado</h3>
      <p><strong>Taller:</strong> {tallerSeleccionado.titulos}</p>
      <p><strong>Instructor:</strong> {tallerSeleccionado.instructor}</p>
      <p><strong>Horario:</strong> {tallerSeleccionado.horario}</p>

      <form onSubmit={guardarInscripcion}>
        <div>
          <label>Nombre del estudiante:</label>
          <br />
          <input
            type="text"
            value={participante}
            onChange={(e) => setParticipante(e.target.value)}
            placeholder="Nombre completo"
            required
          />
        </div>

        <div>
          <label>Programa académico:</label>
          <br />
          <input
            type="text"
            value={programaAcademico}
            onChange={(e) => setProgramaAcademico(e.target.value)}
            placeholder="Ingeniería de Sistemas"
            required
          />
        </div>

        <div>
          <label>Teléfono:</label>
          <br />
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Número de teléfono"
            required
          />
        </div>

        <br />

        <button type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : "Confirmar inscripción"}
        </button>
      </form>

      <p role="status">{mensaje}</p>
    </section>
  );
}

export default FichaInscripcion;
