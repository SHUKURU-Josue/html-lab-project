** start of script.js **

// 1. Create the lunches array
const lunches = [];

// 2. Function to add lunch to the end
function addLunchToEnd(arr, lunchItem) {
  arr.push(lunchItem);
  console.log(`${lunchItem} added to the end of the lunch menu.`);
  return arr;
}

// 3. Function to add lunch to the start
function addLunchToStart(arr, lunchItem) {
  arr.unshift(lunchItem);
  console.log(`${lunchItem} added to the start of the lunch menu.`);
  return arr;
}

// 4. Function to remove last lunch
function removeLastLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.");
  } else {
    const removedItem = arr.pop();
    console.log(`${removedItem} removed from the end of the lunch menu.`);
  }
  return arr;
}

// 5. Function to remove first lunch
function removeFirstLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.");
  } else {
    const removedItem = arr.shift();
    console.log(`${removedItem} removed from the start of the lunch menu.`);
  }
  return arr;
}

// 6. Function to get random lunch
function getRandomLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches available.");
  } else {
    const randomIndex = Math.floor(Math.random() * arr.length);
    const randomLunch = arr[randomIndex];
    console.log(`Randomly selected lunch: ${randomLunch}`);
  }
}

// 7. Function to show lunch menu
function showLunchMenu(arr) {
  if (arr.length === 0) {
    console.log("The menu is empty.");
  } else {
    console.log(`Menu items: ${arr.join(", ")}`);
  }
}

// Example usage:
addLunchToEnd(lunches, "Pizza");
// Output: Pizza added to the end of the lunch menu.

addLunchToEnd(lunches, "Salad");
// Output: Salad added to the end of the lunch menu.

addLunchToStart(lunches, "Burger");
// Output: Burger added to the start of the lunch menu.

showLunchMenu(lunches);
// Output: Menu items: Burger, Pizza, Salad

getRandomLunch(lunches);
// Output: Randomly selected lunch: Pizza (or any random item)

removeFirstLunch(lunches);
// Output: Burger removed from the start of the lunch menu.

removeLastLunch(lunches);
// Output: Salad removed from the end of the lunch menu.

showLunchMenu(lunches);
// Output: Menu items: Pizza

** end of script.js **

