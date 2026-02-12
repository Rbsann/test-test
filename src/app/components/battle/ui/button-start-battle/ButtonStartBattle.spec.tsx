import { store } from "@/store";
import { ButtonStartBattle } from "./ButtonStartBattle";
import { Provider } from "react-redux";
import { render, screen, waitFor } from "@testing-library/react";
import { setSelectedMonster, setComputerMonster } from "@/reducers/monsters/monsters.actions";
import monstersData from "../../../../../../data/monsters.json";
import userEvent from "@testing-library/user-event";

const buttonStartBattleFactory = () => {
  render(
    <Provider store={store}>
      <ButtonStartBattle />
    </Provider>
  );
};
describe("ButtonStartBattle", () => {
  it("should render the button correctly", async () => {
    buttonStartBattleFactory();
    const buttonElement = screen.getByText("Start Battle");
    expect(buttonElement).toBeInTheDocument();
  });

  it("should render the button with enable state", async () => {
    store.dispatch(setSelectedMonster(monstersData.monsters[0]));
    buttonStartBattleFactory();
    const buttonElement = screen.getByText("Start Battle");
    expect(buttonElement).toBeEnabled();
  });

  it("should click the button to start the battle", async () => {
    const user = userEvent.setup();
    const monster1 = monstersData.monsters[0];
    const monster2 = monstersData.monsters[1];

    // Mock fetch API
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          winner: monster1,
          tie: false
        }),
      })
    ) as jest.Mock;

    // Set up both monsters
    store.dispatch(setSelectedMonster(monster1));
    store.dispatch(setComputerMonster(monster2));

    buttonStartBattleFactory();

    const buttonElement = screen.getByText("Start Battle");
    expect(buttonElement).toBeEnabled();

    // Click the button
    await user.click(buttonElement);

    // Wait for the fetch to be called
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/battle"),
        expect.objectContaining({
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            monster1Id: monster1.id,
            monster2Id: monster2.id,
          }),
        })
      );
    });

    // Clean up
    (global.fetch as jest.Mock).mockRestore();
  });
});
