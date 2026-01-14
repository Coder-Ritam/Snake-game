export let direction = "down";
let touchstartX = 0;
let touchstartY = 0;
let touchendX = 0;
let touchendY = 0;

addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    direction = "up";
  } else if (e.key === "ArrowDown") {
    direction = "down";
  } else if (e.key === "ArrowLeft") {
    direction = "left";
  } else if (e.key === "ArrowRight") {
    direction = "right";
  }
});
addEventListener("touchstart", (e) => {
  e.preventDefault();
  touchstartX = e.changedTouches[0].clientX;
  touchstartY = e.changedTouches[0].clientY;
});
addEventListener("touchend", (e) => {
  e.preventDefault();
  touchendX = e.changedTouches[0].clientX;
  touchendY = e.changedTouches[0].clientY;
  handleGestures();
});

function handleGestures() {
  let xDiff = touchendX - touchstartX;
  let yDiff = touchendY - touchstartY;

  // Minimum swipe distance threshold
  const minSwipeDistance = 30;

  // Check if horizontal swipe is greater than vertical swipe
  if (Math.abs(xDiff) > Math.abs(yDiff)) {
    // Horizontal swipe
    if (Math.abs(xDiff) > minSwipeDistance) {
      if (xDiff > 0) {
        // Swiping right
        if (direction !== "left") {
          direction = "right";
        }
      } else if (xDiff < 0) {
        // Swiping left
        if (direction !== "right") {
          direction = "left";
        }
      }
    }
  } else {
    // Vertical swipe
    if (Math.abs(yDiff) > minSwipeDistance) {
      if (yDiff > 0) {
        // Swiping down
        if (direction !== "up") {
          direction = "down";
        }
      } else if (yDiff < 0) {
        // Swiping up
        if (direction !== "down") {
          direction = "up";
        }
      }
    }
  }
}

export function startListenMovement() {}

export function stopListenMovement() {}
