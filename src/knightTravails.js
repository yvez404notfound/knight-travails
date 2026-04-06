class Node {
	parent;
	neighbors = [];

	constructor(position) {
		this.position = position;
	}

	generateNeighbors = function () {
		const adjacentNodes = this.#generateAdjacentNodes(this.position);
		adjacentNodes.forEach((matrix) => {
			this.neighbors.push(new Node(matrix));
		});
	};

	#generateAdjacentNodes = function (startPos) {
		let adjacentMatrices = [];
		let possibleMove;
		const horseMovesVector = [
			[2, 1],
			[2, -1],
			[1, 2],
			[1, -2],
			[-1, 2],
			[-1, -2],
			[-2, 1],
			[-2, -1],
		];

		horseMovesVector.forEach((move) => {
			possibleMove = [startPos[0] + move[0], startPos[1] + move[1]];
			if (isMoveValid(possibleMove)) adjacentMatrices.push(possibleMove);
		});

		return adjacentMatrices;
	};
}

const knightMoves = function (start, target) {
	const startingPos = new Node(start);
	startingPos.generateNeighbors();
	return findShortestPossibleMoves(startingPos, target);
};

const findShortestPossibleMoves = function (startingNode, target) {
	if (!isMoveValid(target)) return -1;

	let seenNodes = new Set();
	let queue = [];

	queue.push(startingNode);
	let currentNode = queue[0];

	while (queue.length >= 1) {
		currentNode = queue[0];
		queue.shift();
		seenNodes.add(currentNode.position.toString());

		if (currentNode.neighbors.length < 1) currentNode.generateNeighbors();

		const isTargetFound = currentNode.neighbors.some((node) => {
			if (node.position.toString() === target.toString()) return true;
		});

		if (isTargetFound) break;

		currentNode.neighbors.forEach((node) => {
			if (!seenNodes.has(node.position.toString())) {
				node.parent = currentNode;
				queue.push(node);
			}
		});
	}

	let paths = [];
	paths.push(target.toString());

	while (currentNode !== null) {
		paths.push(currentNode.position.toString());
		currentNode = currentNode.parent ?? null;
	}

	return paths.reverse();
};

const isMoveValid = function (move) {
	return move[0] >= 0 && move[0] <= 7 && move[1] >= 0 && move[1] <= 7;
};

console.log(knightMoves([3, 3], [4, 3]));

export { knightMoves };
