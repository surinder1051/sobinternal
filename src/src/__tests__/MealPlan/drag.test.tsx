import { removeAtIndex, insertAtIndex, arrayMove } from "../../templates/mealPlan/common/drag";
import { arrayMove as dndKitArrayMove } from "@dnd-kit/sortable";

jest.mock("@dnd-kit/sortable", () => ({
  arrayMove: jest.fn((array, from, to) => {
    const result = [...array];
    const [movedItem] = result.splice(from, 1);
    result.splice(to, 0, movedItem);
    return result;
  }),
}));

describe("drag.ts utility functions", () => {
  const sampleArray = [
    { id: "2025-06-10", day: "Tue" },
    { id: "2025-06-11", day: "Wed" },
    { id: "2025-06-12", day: "Thu" },
    { id: "2025-06-13", day: "Fri" },
  ];

  describe("removeAtIndex", () => {
    it("should remove the item at the given index", () => {
      const result = removeAtIndex(sampleArray, 1);
      expect(result).toHaveLength(3);
      expect(result).toEqual([
        { id: "2025-06-10", day: "Tue" },
        { id: "2025-06-12", day: "Thu" },
        { id: "2025-06-13", day: "Fri" },
      ]);
    });

    it("should return the same array if index is out of bounds", () => {
        const result = removeAtIndex(sampleArray, 10);
        expect(result).toHaveLength(sampleArray.length);
        expect(result).toEqual(sampleArray); // also validate content
      });
  });

  describe("insertAtIndex", () => {
    it("should insert an item at the given index", () => {
      const newItem = { id: "2025-06-15", day: "Sun" };
      const result = insertAtIndex(sampleArray, 2, newItem);
      expect(result).toHaveLength(5);
      expect(result[2]).toEqual(newItem);
    });

    it("should insert at the end if index is out of bounds", () => {
      const newItem = { id: "2025-06-16", day: "Mon" };
      const result = insertAtIndex(sampleArray, 10, newItem);
      expect(result[result.length - 1]).toEqual(newItem);
    });

    it("should insert before the last item if index is -1", () => {
        const newItem = { id: "2025-06-17", day: "Tue" };
        const result = insertAtIndex(sampleArray, -1, newItem);
        expect(result[result.length - 2]).toEqual(newItem);
      });
      
  });

  describe("arrayMove", () => {
    it("should call dndKitArrayMove with correct arguments", () => {
      const result = arrayMove(sampleArray, 1, 2);
      expect(dndKitArrayMove).toHaveBeenCalledWith(sampleArray, 1, 2);
      expect(result[2]).toEqual({ id: "2025-06-11", day: "Wed" });
    });

    it("should return the array unchanged if from equals to", () => {
      const result = arrayMove(sampleArray, 1, 1);
      expect(result).toEqual(sampleArray);
    });
  });
});
