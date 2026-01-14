# Snake-game

A classic arcade game implementation using raw JavaScript, HTML, and CSS. This project focuses on handling game loops, array manipulation for movement logic, and rendering a dynamic grid system based on the viewport size.

## Project Overview

Unlike many snake game tutorials that use the HTML5 `<canvas>` element, this project builds the game board using a grid of div elements. This approach provides a deeper understanding of DOM manipulation and CSS Grid integration with JavaScript.

## Key Features

- **Dynamic Grid System**: The board calculates the number of rows and columns based on the user's screen size to ensure the game fits any display.
- **Game Loop**: Uses setInterval to handle the frame rate and rendering speed.
- **Movement Logic**: The snake body is treated as an array of coordinate objects. Movement is handled by unshifting a new head object based on direction and popping the tail.
- **Collision Detection**: Detects wall collisions and self-collisions (snake eating its own body).
- **State Persistence**: Uses the browser's localStorage to save and retrieve the High Score across sessions.

## Tech Stack

- **HTML5**: Structure and modal elements.
- **CSS3**: CSS Grid for the board layout and Flexbox for UI alignment.
- **JavaScript (ES6+)**: Core game logic, DOM manipulation, and event handling.

## How to Run

- Clone the repository: `git clone https://github.com/your-username/snake-game-js.git`
- Navigate to the project directory.
- Open index.html in your preferred browser.
  - Optional: Use the "Live Server" extension in VS Code for the best experience.

## Code Logic Highlights

### The Grid Calculation

The grid is essentially a 1D array of divs visually arranged into 2D rows and columns. To find the specific index of a block based on X and Y coordinates, I used the following formula:

```javaScript
index = y \* width + x
```

### Snake Movement

The snake is stored as an array of objects:

```javaScript
let snake = [{x: 10, y: 10}, {x: 10, y: 9}, ...];
```

On every frame, we calculate the new head position based on the current direction state, add it to the front of the array, and remove the last element (unless food was eaten).

## Updates

- [x] Mobile devices' touching controls
- [x] Format existing codes
- [x] Split code module
- [ ] Make snack movements codes only triggered in 'in-game' status, fix movement listener
- [ ] Reset all internal params when game end
- [ ] No 180-degree turns
- [ ] Food can't appear inside snack's body
- [ ] Dynamic rows/cols with window size change
