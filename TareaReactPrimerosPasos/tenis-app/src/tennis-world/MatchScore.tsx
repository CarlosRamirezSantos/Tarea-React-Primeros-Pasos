import { useState } from 'react';
import styles from './TennisWorld.module.css';

export const MatchScore = () => {
  const [puntosLocal, setPuntosLocal] = useState(0);
  const [puntosVisitante, setPuntosVisitante] = useState(0);

  const puntoLocal = () => setPuntosLocal(puntosLocal + 15);
  const puntoVisitante = () => setPuntosVisitante(puntosVisitante + 15);

  const reiniciar = () => {
    setPuntosLocal(0);
    setPuntosVisitante(0);
  };

  return (
    <div className={styles.scoreContainer}>
      <h3>Marcador en vivo</h3>
      <div className={styles.scoreDisplay}>
        <span>Local: {puntosLocal}</span>
        <span>Visitante: {puntosVisitante}</span>
      </div>
      
      <div className={styles.controls}>
        <button onClick={puntoLocal}>Punto Local</button>
        <button onClick={puntoVisitante}>Punto Visitante</button>
        <button onClick={reiniciar} className={styles.resetButton}>Reset</button>
      </div>
    </div>
  );
};