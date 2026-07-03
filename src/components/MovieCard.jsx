import React from 'react';


function MovieCard({ pelicula, isFavorite, onToggle }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px' }}>
      <h5>{pelicula.titulo}</h5>
      <p>{pelicula.genero} - {pelicula.año}</p>
      <button onClick={() => onToggle(pelicula.id)}>
        {isFavorite ? '❤️ Quitar de Favoritos' : '🤍 Añadir a Favoritos'}
      </button>
    </div>
  );
}

export default MovieCard;