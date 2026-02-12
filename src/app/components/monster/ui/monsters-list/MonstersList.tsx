"use client";

import { Monster } from "@/interfaces/monster.interface";
import styles from "./MonstersList.module.scss";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import { useAppDispatch } from "@/store/hooks";
import { useState, useEffect, useRef } from "react";
import {
  setSelectedMonster,
  setComputerMonster,
  setBattleWinner,
} from "@/reducers/monsters/monsters.actions";

type MonstersListProps = {
  monsters: Monster[];
};

const MonstersList = ({ monsters }: MonstersListProps) => {
  const dispatch = useAppDispatch();
  const [selectedMonsterId, setSelectedMonsterId] = useState<string | null>(
    null
  );
  const [animatingMonsterId, setAnimatingMonsterId] = useState<string | null>(
    null
  );
  const [computerSelectedMonsterId, setComputerSelectedMonsterId] = useState<string | null>(
    null
  );
  const [isAnimating, setIsAnimating] = useState(false);
  const animationIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleMonsterClick = (monster: Monster) => {
    if (isAnimating) return; // Prevent selection during animation

    // Clear everything first
    setComputerSelectedMonsterId(null);
    setAnimatingMonsterId(null);
    dispatch(setComputerMonster(null));
    dispatch(setBattleWinner(null));

    // Clear any ongoing animation
    if (animationIntervalRef.current) {
      clearInterval(animationIntervalRef.current);
      setIsAnimating(false);
    }

    const value = selectedMonsterId === monster.id ? null : monster.id;
    setSelectedMonsterId(value);
    dispatch(setSelectedMonster(!value ? null : monster));

    // Start computer selection animation if a monster is selected
    if (value) {
      startComputerSelection(monster.id);
    }
  };

  const startComputerSelection = (playerMonsterId: string) => {
    setIsAnimating(true);
    let currentIndex = 0;
    const availableMonsters = monsters.filter((m) => m.id !== playerMonsterId);

    if (availableMonsters.length === 0) return;

    // Animation: cycle through monsters
    animationIntervalRef.current = setInterval(() => {
      setAnimatingMonsterId(availableMonsters[currentIndex].id);
      currentIndex = (currentIndex + 1) % availableMonsters.length;
    }, 300); // Change every 150ms

    // After 2 seconds, select a random computer monster
    setTimeout(() => {
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
      }

      const randomIndex = Math.floor(Math.random() * availableMonsters.length);
      const selectedComputerMonster = availableMonsters[randomIndex];

      setAnimatingMonsterId(null);
      setComputerSelectedMonsterId(selectedComputerMonster.id);
      setIsAnimating(false);
      dispatch(setComputerMonster(selectedComputerMonster));
    }, 2000);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
      }
    };
  }, []);

  return (
    <div>
      <h3 className={styles.titleSelectMonster}>
        {monsters.length > 0 ? "Select your monster" : "No monsters available"}
      </h3>
      <div
        className={`${styles.listMonsters} ${isAnimating ? styles.disabledList : ''}`}
        data-testid="monsters-list-section"
      >
        {monsters.map((monster) => (
          <Card
            className={`${monster.id === selectedMonsterId && styles.selectMonster
              } ${monster.id === animatingMonsterId && styles.animatingMonster
              } ${monster.id === computerSelectedMonsterId && styles.computerSelectedMonster
              } ${styles.cardMonster}`}
            key={monster.id}
            onClick={() => handleMonsterClick(monster)}
            data-testid={monster.id}
          >
            <CardMedia
              className={styles.image}
              component="img"
              image={monster.imageUrl}
              alt={monster.name}
            />
            <p className={styles.title}>{monster.name}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export { MonstersList };
