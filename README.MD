# ♞ Knight’s Travails

A graph traversal problem that finds the shortest path a knight can take between two squares on a standard 8×8 chessboard using Breadth-First Search (BFS).

A knight in chess moves in an “L” shape:

- Two squares in one direction
- One square perpendicular

Given enough moves, a knight can travel from any square to any other square on the board.

The challenge:

> Find the shortest sequence of moves required for a knight to move from a starting position to a target position.

## Instructions

Build a function `knightMoves` that shows the shortest possible way to get from one square to another by outputting all squares the knight will stop on along the way.

# My Solution

The solution I have written uses a Node class that will create an undirected graph. We traverse to the starting position to the target using Breadth First Search traversal. We generate its neighbors (all possible nodes/moves connected to that node) while we traverse and also track its parent node (the node who discovered that node) so we can backtrack the path we took once we found the target. Keep note that we also store the seen nodes in the algorithm so we avoid traversing infinitely.

The full implementation can be found in:

```
src/knightTravails.js
```

## Algorithm Used

### Breadth-First Search (BFS)

BFS is used because:

- The chessboard graph is unweighted
- Each knight move has equal cost (1 move)
- BFS guarantees the shortest path in an unweighted graph

### Why Not DFS?

Depth-First Search does not guarantee the shortest path. BFS explores the board level-by-level, ensuring the first time the target is found is the shortest possible route.
