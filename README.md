# Knights Travails

A JavaScript implementation of the Knight's Shortest Path problem using the Breadth-First Search (BFS) algorithm.

## Project Description

This project solves the classic chess problem: **Find the shortest path for a knight to move from one square to another on a standard 8x8 chessboard.**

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

## Functions

### `getKnightMoves(row, col)`
Generates all valid knight moves from a given position on the chessboard.

**Parameters:**
- `row`: Current row (0-7)
- `col`: Current column (0-7)

**Returns:** Array of valid move coordinates `[[row, col], ...]`

### `checkValidPosition(pos)`
Validates if a position is a proper array with 2 elements.

**Parameters:**
- `pos`: Position to validate

**Returns:** The position if valid, or an error message if invalid

### `knightMoves(start, end)`
Core BFS algorithm that finds the shortest path between two positions.

**Parameters:**
- `start`: Starting position `[row, col]`
- `end`: Destination position `[row, col]`

**Returns:** Array of coordinates representing the path, or `null` if no path found

### `knightPathOut(start, end)`
Outputs the result in a human-readable format.

**Parameters:**
- `start`: Starting position `[row, col]`
- `end`: Destination position `[row, col]`

**Output:** Prints the number of moves and the complete path to the console

## Usage

```javascript
// Simple move (1 move away)
knightPathOut([0,0], [1,2]);
// Output:
// You made it in 1 moves! Below is the valid path:
// [ 0, 0 ]
// [ 1, 2 ]

// Medium distance
knightPathOut([3,3], [4,5]);
// Output:
// You made it in 1 moves! Below is the valid path:
// [ 3, 3 ]
// [ 4, 5 ]

// Same position
knightPathOut([3,3], [3,3]);
// Output:
// You made it in 0 moves! Below is the valid path:
// [ 3, 3 ]

// Longer path
knightPathOut([0,0], [7,7]);
// Output:
// You made it in 6 moves! Below is the valid path:
// [ 0, 0 ]
// [ 1, 2 ]
// ... (additional moves)
// [ 7, 7 ]
```

## Running the Code

```bash
node index.js
```

This will execute the test cases defined at the bottom of the file.

## Complexity Analysis

- **Time Complexity:** O(n²) where n = 8 (board size). In worst case, we visit all 64 squares.
- **Space Complexity:** O(n²) for the queue and visited set.

## Chess Board Coordinates

The board uses standard array indexing:
- Rows: 0-7 (top to bottom)
- Columns: 0-7 (left to right)

Example: `[0,0]` is the top-left corner, `[7,7]` is the bottom-right corner

## Key Features

✓ Finds the shortest path guaranteed  
✓ Efficient BFS implementation  
✓ Clean, readable code structure  
✓ Handles edge cases (same position, corner moves, etc.)  
✓ Formatted console output

## License

This project is part of The Odin Project curriculum.
