let gold = 10;
let ore = 0;
let wood = 0;
let swords = 0;
let axes = 0;
let fireBurning = false;

function help() {
  return `INSTRUCTIONS:
Blacksmith is a simple text base game.

As a blacksmith you convert ore and wood into swords and axes. You buy your resources using gold and sell your weapons for gold.

COMMANDS:
- fire()
- buy(item)
- make(item)
- sell(item)
- inventory()
- help()`;
}

function inventory() {
  return `Current Inventory:
Gold: ${gold}
Ore: ${ore}
Wood: ${wood}
Swords: ${swords}
Axes: ${axes}`;
}

function fire() {
  if (fireBurning) {
    fireBurning = false;
    return "The fire is out.";
  }

  if (wood >= 1) {
    wood--;
    fireBurning = true;
    return "The fire is going.";
  }

  return "You do not have enough wood. Buy wood using the buy('wood') command.";
}

function buy(item) {
  if (fireBurning) {
    return "You cannot buy items while the fire is burning.";
  }

  if (item === "ore") {
    if (gold >= 3) {
      gold -= 3;
      ore++;
      return "You bought 1 ore.";
    }

    return "You do not have enough gold to buy ore.";
  }

  if (item === "wood") {
    if (gold >= 1) {
      gold--;
      wood++;
      return "You bought 1 wood.";
    }

    return "You do not have enough gold to buy wood.";
  }

  return "You can only buy 'ore' or 'wood'.";
}

function make(item) {
  if (!fireBurning) {
    return "You need to start the fire first using fire().";
  }

  if (item === "sword") {
    if (ore >= 2 && wood >= 1) {
      ore -= 2;
      wood--;
      swords++;
      return "You made 1 sword.";
    }

    return "You do not have enough ore or wood to make a sword.";
  }

  if (item === "axe") {
    if (ore >= 1 && wood >= 2) {
      ore--;
      wood -= 2;
      axes++;
      return "You made 1 axe.";
    }

    return "You do not have enough ore or wood to make an axe.";
  }

  return "You can only make 'sword' or 'axe'.";
}

function sell(item) {
  if (fireBurning) {
    return "You cannot sell weapons while the fire is burning.";
  }

  if (item === "sword") {
    if (swords >= 1) {
      swords--;
      gold += 5;
      return "You sold 1 sword for 5 gold.";
    }

    return "You do not have any swords to sell.";
  }

  if (item === "axe") {
    if (axes >= 1) {
      axes--;
      gold += 4;
      return "You sold 1 axe for 4 gold.";
    }

    return "You do not have any axes to sell.";
  }

  return "You can only sell 'sword' or 'axe'.";
}

console.log(help());