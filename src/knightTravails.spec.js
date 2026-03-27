import { knightMoves } from "./knightTravails";

describe("Knight Travails", () => {
	test("should give the fastest path to target 1", () => {
		expect(knightMoves([0, 0], [3, 3])).toEqual([
			[0, 0],
			[2, 1],
			[3, 3],
		]);
	});

	test("should give the fastest path to target 2", () => {
		expect(knightMoves([3, 3], [0, 0])).toEqual([
			[3, 3],
			[2, 1],
			[0, 0],
		]);
	});

	test("should give the fastest path to target 3", () => {
		expect(knightMoves([0, 0], [7, 7])).toEqual([
			[0, 0],
			[2, 1],
			[4, 2],
			[6, 3],
			[4, 4],
			[6, 5],
			[7, 7],
		]);
	});

	test("should give the fastest path to target 3", () => {
		expect(knightMoves([3, 3], [4, 3])).toEqual([
			[3, 3],
			[4, 5],
			[2, 4],
			[4, 3],
		]);
	});

	test("should return -1 if given moves is out of bounds", () => {
		expect(knightMoves([-1, -1], [10, 100])).toBe(-1);
	});
});
