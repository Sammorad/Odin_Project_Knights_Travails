# Knights Travails

Implementation of the Knight's Shortest Path problem using the Breadth-First Search (BFS) algorithm.

## Project Description

This project solves the chess problem, helping me find the shortest path for a knight to move from one square to another on a standard 8x8 chessboard.

A knight moves in an "L" shape: 2 squares in one direction and 1 square perpendicular (or vice versa). The challenge is to find the minimum number of moves needed to reach the destination square.

## How It Works

The solution uses **Breadth-First Search (BFS)**, which guarantees finding the shortest path in an unweighted graph.

### Algorithm Overview:
1. Start from the initial position
2. Generate all valid knight moves from the current position
3. Add unvisited moves to a queue
4. Mark visited positions to avoid cycles
5. Continue until the destination is reached
6. Return the complete path

## Running the Code

```
node index.js
```

This will execute the test cases defined at the bottom of the file.

## Chess Board Coordinates

The board uses standard array indexing:
- Rows: 0-7 (top to bottom)
- Columns: 0-7 (left to right)

Example: `[0,0]` is the top-left corner, `[7,7]` is the bottom-right corner

## Key Features

✓ Finds the shortest path guaranteed  
✓ Efficient BFS implementation  
✓ Clean, readable code structure  



