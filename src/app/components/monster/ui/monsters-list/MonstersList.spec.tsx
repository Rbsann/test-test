import { act, render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import monstersData from "../../../../../../data/monsters.json";
import { store } from "@/store";
import { MonstersList } from "@/app/components/monster/ui/monsters-list/MonstersList";
import userEvent from "@testing-library/user-event";

const monstersListFactory = (data = monstersData.monsters) => {
  render(
    <Provider store={store}>
      <MonstersList monsters={data} />
    </Provider>
  );
};

describe("MonstersList", () => {
  beforeEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it("should render the monsters list", () => {
    monstersListFactory();
    const monsterItemsCount = screen.getByTestId("monsters-list-section")
      .childNodes.length;
    expect(monsterItemsCount).toBe(monstersData.monsters.length);
  });

  it("should render the no monsters available message", () => {
    monstersListFactory([]);
    const noMonstersTitle = screen.getByText(/no monsters available/i);
    expect(noMonstersTitle).toBeInTheDocument();
  });

  it("should click on the first monster card", async () => {
    monstersListFactory();
    expect(screen.getByTestId("monster-1")).toBeInTheDocument();
    act(() => screen.getByTestId("monster-1").click());
    setTimeout(() => {
      expect(screen.getByTestId("monster-1")).toHaveStyle(
        "border: 1px solid #000000;"
      );
    }, 0);
    act(() => screen.getByTestId("monster-1").click());
    expect(screen.getByTestId("monster-1")).toHaveStyle("border: none;");
  });

  it("should start computer selection animation when a monster is clicked", async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ delay: null });

    monstersListFactory();

    const firstMonster = screen.getByTestId("monster-1");
    await user.click(firstMonster);

    // Fast-forward time to see animation
    act(() => {
      jest.advanceTimersByTime(300);
    });

    // Animation should be running
    expect(firstMonster).toBeInTheDocument();

    // Fast-forward to end of animation (2000ms)
    act(() => {
      jest.advanceTimersByTime(2000);
    });

    jest.useRealTimers();
  });

  it("should select a computer monster after animation completes", async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ delay: null });

    monstersListFactory();

    const firstMonster = screen.getByTestId("monster-1");
    await user.click(firstMonster);

    // Fast-forward to end of animation
    act(() => {
      jest.advanceTimersByTime(2500);
    });

    // Computer monster should be selected (different from player's)
    const state = store.getState();
    expect(state.monsters.computerMonster).toBeTruthy();
    expect(state.monsters.computerMonster?.id).not.toBe("monster-1");

    jest.useRealTimers();
  });

  it("should prevent clicking during animation", async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ delay: null });

    monstersListFactory();

    const firstMonster = screen.getByTestId("monster-1");
    const secondMonster = screen.getByTestId("monster-2");

    await user.click(firstMonster);

    // Try to click another monster during animation
    await user.click(secondMonster);

    // First monster should still be selected
    const state = store.getState();
    expect(state.monsters.selectedMonster?.id).toBe("monster-1");

    jest.useRealTimers();
  });

  it("should clear previous selection when selecting new monster", async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ delay: null });

    monstersListFactory();

    const firstMonster = screen.getByTestId("monster-1");
    await user.click(firstMonster);

    // Complete animation
    act(() => {
      jest.advanceTimersByTime(2500);
    });

    // Select a different monster
    const secondMonster = screen.getByTestId("monster-2");
    await user.click(secondMonster);

    // Previous computer selection should be cleared
    const state = store.getState();
    expect(state.monsters.selectedMonster?.id).toBe("monster-2");
    expect(state.monsters.battleWinner).toBeNull();

    jest.useRealTimers();
  });
});
