import { useState } from 'react';
import styles from './TennisWorld.module.css';

export const PlayerRanking = () => {
  const [jugadores, setJugadores] = useState(['Carlos Alcaraz', 'Novak Djokovic', 'Rafa Nadal', 'Jannik Sinner']);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleDrop = (indexDrop: number) => {
    if (draggedIndex === null) return;

    const listaCopia = [...jugadores];
    const jugadorMovido = listaCopia[draggedIndex];

    listaCopia.splice(draggedIndex, 1);
    listaCopia.splice(indexDrop, 0, jugadorMovido);

    setJugadores(listaCopia);
    setDraggedIndex(null);
  };

  return (
    <div className={styles.rankingContainer}>
      <h3>Ranking ATP (Arrástralos para ordenar)</h3>
      <ul className={styles.rankingList}>
        {jugadores.map((jugador, index) => (
          <li
            key={jugador}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(index)}
            className={styles.playerItem}
          >
            <strong>{index + 1}.</strong> {jugador}
          </li>
        ))}
      </ul>
    </div>
  );
};