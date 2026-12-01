import './App.css'
import { useState, useEffect } from 'react'
import ExerciseCard from './components/ExerciseCard'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  const [exercises, setExercises] = useState(() => {
    const saved = localStorage.getItem("exercises");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("exercises", JSON.stringify(exercises));
  }, [exercises]);
  const [nombre, setNombre] = useState('Sentadillas')
  const [series, setSeries] = useState(3)
  const [repeticiones, setRepeticiones] = useState(12)
  const [peso, setPeso] = useState(30)
  const [editId, setEditId] = useState(null)


  function saveExercise() {
    if (series < 1 || series > 4) {
      toast.error('Las series deben estar entre 1 y 4')
      return
    }
    if (repeticiones < 1 || repeticiones > 15) {
      toast.error('Las repeticiones deben estar entre 1 y 15')
      return
    }
    if (peso < 1 || peso > 300) {
      toast.error('El peso debe estar entre 1 y 300 kg')
      return
    }
    if (editId === null) {
      setExercises([
        ...exercises,
        {
          id: Date.now(),
          nombre: nombre,
          series: series,
          repeticiones: repeticiones,
          peso: peso
        }
      ])
      toast.success('Ejercicio agregado')
    } else {
      setExercises(
        exercises.map(exercise =>
          exercise.id === editId
            ? { ...exercise, nombre: nombre, series: series, repeticiones: repeticiones, peso: peso }
            : exercise
        )
      )
      toast.success('Cambios guardados')
      setEditId(null)
    }
  }

  function startEdit(exercise) {
    setNombre(exercise.nombre)
    setSeries(exercise.series)
    setRepeticiones(exercise.repeticiones)
    setPeso(exercise.peso)
    setEditId(exercise.id)
  }

  function cancelEdit() {
    setEditId(null)
  }

  function deleteExercise(id) {
    setExercises(exercises.filter(exercise => exercise.id !== id))
    toast.info('Ejercicio eliminado')
    if (editId === id) {
      setEditId(null)
    }
  }

  return (
    <main>
      <h1>RepLog</h1>
      <p>Your personal workout tracker</p>
      <div className="exercise-form">
        <label>
          Ejercicio
          <select
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          >
            <option value="Sentadillas">Sentadillas</option>
            <option value="Press de banca">Press de banca</option>
            <option value="Peso muerto">Peso muerto</option>
            <option value="Curl de bíceps">Curl de bíceps</option>
          </select>
        </label>

        <label>
          Series
          <input
            type="number"
            min="1"
            max="4"
            value={series}
            onChange={(e) => setSeries(Number(e.target.value))}
          />
        </label>

        <label>
          Repeticiones
          <input
            type="number"
            min="1"
            max="15"
            value={repeticiones}
            onChange={(e) => setRepeticiones(Number(e.target.value))}
          />
        </label>

        <label>
          Peso (kg)
          <input
            type="number"
            min="1"
            max="300"
            value={peso}
            onChange={(e) => setPeso(Number(e.target.value))}
          />
        </label>
        <button onClick={saveExercise}>
          {editId === null ? 'Agregar ejercicio' : 'Guardar cambios'}
        </button>
      </div>

      <div className="exercise-list">
        {exercises.map(exercise => (
          <ExerciseCard
            key={exercise.id}
            id={exercise.id}
            nombre={exercise.nombre}
            series={exercise.series}
            repeticiones={exercise.repeticiones}
            peso={exercise.peso}
            onDelete={deleteExercise}
            onEdit={() => startEdit(exercise)}
            isEditing={exercise.id === editId}
            onCancel={cancelEdit}
          />
        ))}
      </div>
      <ToastContainer theme="dark" position="top-center" />
    </main>

  )
}

export default App