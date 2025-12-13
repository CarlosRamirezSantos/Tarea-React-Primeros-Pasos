import { WelcomeCourt } from './WelcomeCourt';
import { MatchScore } from './MatchScore';
import { PlayerRanking } from './PlayerRanking';
import styles from './TennisWorld.module.css';

export const TennisApp = () => {
  return (
    <div className={styles.appContainer}>
      <WelcomeCourt />
      <MatchScore />
      <PlayerRanking />
    </div>
  );
};