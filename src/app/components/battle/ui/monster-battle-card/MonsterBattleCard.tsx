import { Monster } from "@/interfaces/monster.interface";
import styles from "./MonsterBattleCard.module.scss";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";


type MonsterCardProps = {
  monster?: Monster | null;
  title?: string;
};

const MonsterBattleCard = (props: MonsterCardProps) => {
  const { monster, title } = props;

  return (
    <Card className={styles.battleCardPlayer}>
      {monster ? (
        <>
          <CardMedia
            className={styles.image}
            component="img"
            image={monster.imageUrl}
            alt={monster.name}
          />
          <h2 className={styles.monsterName}>{monster.name}</h2>

          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>HP</span>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${monster.hp}%` }}
                />
              </div>
            </div>

            <div className={styles.statItem}>
              <span className={styles.statLabel}>Attack</span>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${monster.attack}%` }}
                />
              </div>
            </div>

            <div className={styles.statItem}>
              <span className={styles.statLabel}>Defense</span>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${monster.defense}%` }}
                />
              </div>
            </div>

            <div className={styles.statItem}>
              <span className={styles.statLabel}>Speed</span>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${monster.speed}%` }}
                />
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.centralized}>
          {title && <p className={styles.title}>{title}</p>}
        </div>
      )}
    </Card>
  );
};

export { MonsterBattleCard };
