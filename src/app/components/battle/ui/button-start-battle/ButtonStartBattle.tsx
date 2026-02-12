"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import styles from "./ButtonStartBattle.module.scss";
import { useSelector } from "react-redux";
import {
  selectSelectedMonster,
  selectComputerMonster,
} from "@/reducers/monsters/monsters.selectors";
import { useAppDispatch } from "@/store/hooks";
import { setBattleWinner } from "@/reducers/monsters/monsters.actions";
import { useState } from "react";

const ButtonStartBattle = () => {
  const dispatch = useAppDispatch();
  const selectedMonster = useSelector(selectSelectedMonster);
  const computerMonster = useSelector(selectComputerMonster);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartBattleClick = async () => {
    if (!selectedMonster || !computerMonster) return;

    setIsLoading(true);
    setError(null);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

      // Start both the API call and minimum loading time
      const [battleResponse] = await Promise.all([
        fetch(`${baseUrl}/api/battle`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            monster1Id: selectedMonster.id,
            monster2Id: computerMonster.id,
          }),
        }),
        // Minimum loading time of 1 second to show spinner
        new Promise(resolve => setTimeout(resolve, 1000))
      ]);

      if (!battleResponse.ok) {
        const errorData = await battleResponse.json().catch(() => ({}));
        throw new Error(errorData.error || 'Battle failed');
      }

      const battleResult = await battleResponse.json();
      dispatch(setBattleWinner(battleResult.winner));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to start battle';
      setError(errorMessage);
      console.error('Battle error:', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        className={`${styles.startBattleButton} ${selectedMonster ? styles.darkButton : styles.lightButton
          }`}
        disabled={selectedMonster === null || computerMonster === null || isLoading}
        onClick={handleStartBattleClick}
      >
        {isLoading ? (
          <CircularProgress size={20} style={{ color: 'white' }} />
        ) : (
          <Typography
            variant="button"
            color="initial"
            className={styles.typographyButton}
          >
            Start Battle
          </Typography>
        )}
      </Button>
      {error && (
        <Typography style={{ color: 'red', fontSize: '12px', marginTop: '8px' }}>
          {error}
        </Typography>
      )}
    </>
  );
};

export { ButtonStartBattle };
