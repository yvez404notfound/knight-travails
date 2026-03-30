class Node {
	neighbors = [];

	constructor(value) {
		this.value = value;
	}

	generateNeighbors = function () {
		const adjacentMatrices = generateAdjacentMatrices(this.value);

		adjacentMatrices.forEach((matrix) => {
			this.neighbors.push(new Node(matrix));
		});
	};
}

const knightMoves = function (start, target) {
	let haveVisited = [];
	const startingPos = new Node(start);
	startingPos.generateNeighbors();

	return startingPos;
};

const generateAdjacentMatrices = function (value) {
	let adjacentMatrices = [];
	const col1 = value[0];
	let col2 = 1;
	const row1 = value[1];
	let row2 = 2;

	for (let i = 0; i <= 1; i++) {
		const move = moveUpLeft(row1, row2, col1, col2);
		if (isMoveValid(move)) adjacentMatrices.push(move);
		col2++;
		row2--;
	}

	((row2 = 2), (col2 = 1));
	for (let i = 0; i <= 1; i++) {
		const move = moveUpRight(row1, row2, col1, col2);
		if (isMoveValid(move)) adjacentMatrices.push(move);
		col2++;
		row2--;
	}

	((row2 = 2), (col2 = 1));
	for (let i = 0; i <= 1; i++) {
		const move = moveDownLeft(row1, row2, col1, col2);
		if (isMoveValid(move)) adjacentMatrices.push(move);
		col2++;
		row2--;
	}

	((row2 = 2), (col2 = 1));
	for (let i = 0; i <= 1; i++) {
		const move = moveDownRight(row1, row2, col1, col2);
		if (isMoveValid(move)) adjacentMatrices.push(move);
		col2++;
		row2--;
	}

	return adjacentMatrices;
};

const moveUpLeft = function (row1, row2, col1, col2) {
	return [row1 + row2, col1 - col2];
};

const moveUpRight = function (row1, row2, col1, col2) {
	return [row1 + row2, col1 + col2];
};

const moveDownLeft = function (row1, row2, col1, col2) {
	return [row1 - row2, col1 - col2];
};

const moveDownRight = function (row1, row2, col1, col2) {
	return [row1 - row2, col1 + col2];
};

const isMoveValid = function (move) {
	return move[0] >= 0 && move[0] <= 7 && move[1] >= 0 && move[1] <= 7
		? true
		: false;
};

console.log(knightMoves([0, 0], [3, 3]));

export { knightMoves };
