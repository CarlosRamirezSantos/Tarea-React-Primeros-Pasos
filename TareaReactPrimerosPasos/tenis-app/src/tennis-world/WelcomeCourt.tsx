import styles from './TennisWorld.module.css';
import nadalImg from '../assets/nadal.jpg'; 

export const WelcomeCourt = () => {
  return (
    <section className={styles.welcomeSection}>
      <h1 className={styles.welcomeTitle}>🎾 Club de Tenis DAW</h1>
      <p>Bienvenido a Tenis DAW. Aquí podrás controlar los marcadores y el ranking.</p>
      
      <img 
        src={nadalImg} 
        alt="Rafa Nadal" 
        className={styles.welcomeImage}
      />
    </section>
  );
};