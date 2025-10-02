let gameboard = document.getElementById("gameboard");
let inventory = document.getElementsByClassName("inventory");
const ctx = gameboard.getContext("2d");

const cobble = new Image();
cobble.src = "./Sprites/Cobble.png";

const wall = new Image();
wall.src = "./Sprites/obsidian.png"
const chest = new Image();
chest.src = "./Sprites/chest.png"

let tileSize = 32;
let tileOutputSize = 1; 
let updatedTileSize = tileSize * tileOutputSize;

let tilemap = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 0],
    [0, 5, 4, 3, 0, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
];

gameboard.width = tilemap[0].length * updatedTileSize;
gameboard.height = tilemap.length * updatedTileSize;

chestTiles = [3,4,5]
class character {
    constructor() {
      this.x = 0;
      this.y = 0;
      this.dy = 0;
      this.dx = 0;
      this.image = new Image();
      this.speed = 0;
      this.h = 32;
      this.w = 32
      this.inv = []
      this.items = 0
    }
  }

let MC = new character()
MC.image.src = './Sprites/Sigismund/Front.png'
let MCBody = MC.image

MC.x = tileSize*6
MC.y = tileSize*11
MC.speed = 0.75



function drawTilemap() {
    for (let i = 0; i < tilemap.length; i++) {
        for (let j = 0; j < tilemap[i].length; j++) {
            if (tilemap[i][j] === 1) {
                ctx.drawImage(cobble,0, 0, tileSize, tileSize,j * updatedTileSize, i * updatedTileSize,updatedTileSize, updatedTileSize);
            }else if (tilemap[i][j] === 0){
                ctx.drawImage(wall,0, 0, tileSize, tileSize,j * updatedTileSize, i * updatedTileSize,updatedTileSize, updatedTileSize);
            }else if (tilemap[i][j]===3 || tilemap[i][j]===4 || tilemap[i][j]===5){
                ctx.drawImage(chest,0, 0, tileSize, tileSize,j * updatedTileSize, i * updatedTileSize,updatedTileSize, updatedTileSize);
            }
            
        }
    }

    
};
function drawMC(){
    ctx.drawImage(MCBody, MC.x, MC.y)
}


let keys = {}
window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
    updateMCDirection();
});

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    updateMCDirection();
    characterAction();
});

function updateMCDirection() {
    MC.dx = 0;
    MC.dy = 0;

    if (keys['ArrowUp'] || keys['w']) {
      MC.dy = -MC.speed;
    }
    if (keys['ArrowDown'] || keys['s']) {
      MC.dy = MC.speed;
    }
    if (keys['ArrowLeft'] || keys['a']) {
      MC.dx = -MC.speed;
    }
    if (keys['ArrowRight'] || keys['d']) {
      MC.dx = MC.speed;
    }

}

function characterAction(){
    if (keys[' '] || keys['e']) {
        if(isChest(MC.x, MC.y)[0]){
            lootTable(isChest(MC.x, MC.y)[1]);
        }
    }
}

function lootTable(chestNum){
    if(MC.items<5){
        let Roll = Math.floor(Math.random()*3)
        
        if (chestNum == 3){
            MC.inv.push = 'chainsword';
            inventory[MC.items].src = './Sprites/items/chainsword.png';
            MC.items++
        }else if(chestNum == 4){
            MC.inv.push = 'claw';
            inventory[MC.items].src = './Sprites/items/thunder claw.png';
            MC.items++
        }else{
            MC.inv.push = 'chainsword';
            inventory[MC.items].src = './Sprites/items/chainsword.png';
            MC.items++
        }
    }
} // FINISH THIS

function isChest(x,y){
    const tileX = Math.floor(x / updatedTileSize);
    const facingY = (Math.floor((y) / updatedTileSize))-1;

    return [(tilemap[facingY][tileX] == 3||tilemap[facingY][tileX] == 4||tilemap[facingY][tileX] == 3), tilemap[facingY][tileX]];
} // FINISH THIS

function passable(x,y){
    // Convert pixel coordinates to tilemap indices
    const tileX = Math.floor(x / updatedTileSize);
    const tileY = Math.floor(y / updatedTileSize);

    // Ensure tile indices are within the bounds of the tilemap
    if (tileX < 0 || tileY < 0 || tileY >= tilemap.length || tileX >= tilemap[0].length) {
        return false; // Treat out-of-bounds as non-passable
    }

    // Check the tile type; `0` is non-passable (wall)
    return tilemap[tileY][tileX] == 1;
}

function attack(){
    
}

function gameLoop() {
    // Clear the gameboard
    ctx.clearRect(0, 0, gameboard.width, gameboard.height);
    drawTilemap();
    drawMC();
    
    // Update MC position
    const nextX = MC.x + MC.dx;
    const nextY = MC.y + MC.dy;

    // Check collisions for each axis separately
    if (passable(nextX, MC.y) && passable(nextX + MC.w - 1, MC.y) &&
        passable(nextX, MC.y + MC.h - 1) && passable(nextX + MC.w - 1, MC.y + MC.h - 1)) {
        MC.x = nextX; // Update X position if no collision
    }

    if (passable(MC.x, nextY) && passable(MC.x + MC.w - 1, nextY) &&
        passable(MC.x, nextY + MC.h - 1) && passable(MC.x + MC.w - 1, nextY + MC.h - 1)) {
        MC.y = nextY; // Update Y position if no collision
    }
    // Request the next frame
    requestAnimationFrame(gameLoop);
}



cobble.onload = () =>{
    drawTilemap();
    gameLoop(); 
};