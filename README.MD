# Problem

Build a function `knightMoves` that shows the shortest possible way to get from one square to another by outputting all squares the knight will stop on along the way.

## My Solution

The solution I have written uses Node class that will create an undirected graph and Breadth First Search traversal. As we traverse to the starting position node we generate its neighbors (all possible nodes/moves connected to that node) and also track its parent node (the node who discovered that node) so we can backtrack the path we took once we found the target. Keep note that we also store the seen nodes in the algorithm so we avoid traversing infinitely.
