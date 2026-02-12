import { MonstersList } from "./ui/monsters-list/MonstersList";
import { Monster as MonsterType } from "@/interfaces/monster.interface";

const Monster = async () => {
  let monsters: MonsterType[] = [];
  let error: string | null = null;

  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/monsters`, {
      cache: 'no-store', // Ensures fresh data on each request
    });
    console.log('Response:', response, '`ssss');

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || `Failed to fetch monsters: ${response.status} ${response.statusText}`
      );
    }

    monsters = await response.json();
    console.log('Monsters fetched from API:', monsters);
  } catch (err) {
    error = err instanceof Error ? err.message : 'Unknown error occurred';
    console.error('Error fetching monsters:', error);
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        <p>Error loading monsters: {error}</p>
      </div>
    );
  }

  return <MonstersList monsters={monsters} />;
};

export { Monster };
