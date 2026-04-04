class Node {
	parent;
	neighbors = [];

	constructor(value) {
		this.value = value;
	}

	generateNeighbors = function () {
		const adjacentMatrices = this.#generateAdjacentMatrices(this.value);

		adjacentMatrices.forEach((matrix) => {
			this.neighbors.push(new Node(matrix));
		});
	};

	#generateAdjacentMatrices = function (value) {
		let adjacentMatrices = [];
		const row1 = value[0];
		let row2 = 2;
		const col1 = value[1];
		let col2 = 1;

		let move;

		// move up-left
		for (let i = 0; i <= 1; i++) {
			move = [row1 + row2, col1 - col2];
			if (this.#isMoveValid(move)) adjacentMatrices.push(move);
			col2++;
			row2--;
		}

		// move up-right
		((row2 = 2), (col2 = 1));
		for (let i = 0; i <= 1; i++) {
			move = [row1 + row2, col1 + col2];
			if (this.#isMoveValid(move)) adjacentMatrices.push(move);
			col2++;
			row2--;
		}

		// move down-left
		((row2 = 2), (col2 = 1));
		for (let i = 0; i <= 1; i++) {
			move = [row1 - row2, col1 - col2];
			if (this.#isMoveValid(move)) adjacentMatrices.push(move);
			col2++;
			row2--;
		}

		// move down-right
		((row2 = 2), (col2 = 1));
		for (let i = 0; i <= 1; i++) {
			move = [row1 - row2, col1 + col2];
			if (this.#isMoveValid(move)) adjacentMatrices.push(move);
			col2++;
			row2--;
		}

		return adjacentMatrices;
	};

	#isMoveValid = function (move) {
		return move[0] >= 0 && move[0] <= 7 && move[1] >= 0 && move[1] <= 7
			? true
			: false;
	};
}

const knightMoves = function (start, target) {
	const startingPos = new Node(start);
	startingPos.generateNeighbors();
	return findShortestPossibleMoves(startingPos, target);
};

const findShortestPossibleMoves = function (startingNode, target) {
	let seenNodes = new Set();
	let queue = [];

	queue.push(startingNode);
	let currentNode = queue[0];

	while (queue.length >= 1) {
		currentNode = queue[0];
		queue.shift();
		seenNodes.add(currentNode.value.toString());

		if (currentNode.neighbors.length < 1) currentNode.generateNeighbors();

		const isTargetFound = currentNode.neighbors.some((node) => {
			if (node.value.toString() === target.toString()) return true;
		});

		if (isTargetFound) break;

		currentNode.neighbors.forEach((node) => {
			if (!seenNodes.has(node.value.toString())) {
				node.parent = currentNode;
				queue.push(node);
			}
		});
	}

	let paths = [];
	paths.push(target.toString());
	while (currentNode !== null) {
		paths.push(currentNode.value.toString());
		currentNode = currentNode.parent ?? null;
	}

	return paths;
};

console.log(knightMoves([3, 3], [7, 7]));

export { knightMoves };
