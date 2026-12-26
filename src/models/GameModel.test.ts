import { describe, it, expect } from "vitest";
import { createInitialState, updateLetterPosition, spawnLetter, getTargetPositions, moveLetter, createBoard } from "./GameModel";
import { GRID_HEIGHT, MAX_BURNED } from "@/constants/gameConstants";

const withFallingAtBottom = (letter = "Q") => {
  const s = createInitialState();
  return { ...s, bookPosition: { x: 99, y: 99 }, firePosition: { x: 99, y: 99 },
    activeLetter: { id: 1, letter, position: { x: 0, y: GRID_HEIGHT - 2 } } };
};

describe("GameModel", () => {
  it("spelet är slut när 10 bokstäver har brunnit upp", () => {
    const s = { ...withFallingAtBottom(), burnedLetters: Array(MAX_BURNED - 1).fill("A") };
    const r = updateLetterPosition(s);
    expect(MAX_BURNED).toBe(10);
    expect(r.event).toBe("gameover");
    expect(r.newState.isGameOver).toBe(true);
    expect(spawnLetter(r.newState)).toBeNull();
  });

  it("ett klart ord ger 10 poäng per bokstav", () => {
    const s = createInitialState();
    const targets = getTargetPositions(s.currentWord);
    const last = targets[targets.length - 1];
    const state = { ...s, bookPosition: { x: 99, y: 99 }, firePosition: { x: 99, y: 99 },
      matchedLetters: targets.slice(0, -1).map(({ x, y, letter }) => ({ x, y, letter })),
      activeLetter: { id: 1, letter: last.letter, position: { x: last.x, y: last.y - 1 } } };
    const r = updateLetterPosition(state);
    expect(r.event).toBe("completed");
    expect(r.newState.score).toBe(s.currentWord.length * 10);
    expect(r.newState.wordsCompleted).toBe(1);
  });

  describe("elden och boken tar bara det som når dem", () => {
    const at = (x: number, y: number, letter = "U") => {
      const s = createInitialState();
      return { ...s, currentWord: "KATT", firePosition: { x: 0, y: 4 }, bookPosition: { x: 6, y: 4 },
        activeLetter: { id: 1, letter, position: { x, y } } };
    };
    const fall = (state: ReturnType<typeof at>, ticks: number) => {
      let s = state;
      const events: string[] = [];
      for (let i = 0; i < ticks && s.activeLetter; i++) {
        const r = updateLetterPosition(s);
        events.push(r.event);
        s = r.newState;
      }
      return { s, events };
    };

    it("en bokstav som faller rakt ner bredvid elden brinner inte", () => {
      const { events } = fall(at(1, 2), 4);
      expect(events).not.toContain("burned");
      expect(events).not.toContain("collected");
    });

    it("en bokstav som faller rakt ner bredvid boken sparas inte", () => {
      const { events } = fall(at(5, 2), 4);
      expect(events).not.toContain("collected");
      expect(events).not.toContain("burned");
    });

    it("en bokstav som faller ovanpå elden brinner", () => {
      expect(fall(at(0, 2), 3).events).toContain("burned");
    });

    it("en bokstav som flyttas in i elden från sidan brinner", () => {
      const s = moveLetter(at(1, 4), "left");
      expect(s.activeLetter?.position).toEqual({ x: 0, y: 4 });
      expect(updateLetterPosition(s).event).toBe("burned");
    });

    it("en bokstav som flyttas in i boken från sidan sparas", () => {
      const s = moveLetter(at(5, 4), "right");
      const r = updateLetterPosition(s);
      expect(r.event).toBe("collected");
      expect(r.newState.collectedLetters).toContain("U");
    });
  });

  it("den fallande bokstaven ritas ovanpå ordets rad", () => {
    const s = createInitialState();
    const t = getTargetPositions(s.currentWord)[0];
    const other = t.letter === "Q" ? "Z" : "Q";
    const state = { ...s, activeLetter: { id: 1, letter: other, position: { x: t.x, y: t.y } } };
    expect(createBoard(state)[t.y][t.x]).toBe(other);
  });
});
