function ExerciseCard({ id, nombre, series, repeticiones, peso, onDelete, onEdit, isEditing, onCancel }) {
  return (
    <article>
      <h3>{nombre}</h3>
      <p>{series} series</p>
      <p>{repeticiones} repeticiones</p>
      <p>{peso} kg</p>
      {isEditing ? (
        <button onClick={onCancel}>Cancelar</button>
      ) : (
        <button onClick={onEdit}>Editar</button>
      )}
      <button onClick={() => onDelete(id)}>Eliminar</button>
    </article>
  )
}

export default ExerciseCard
