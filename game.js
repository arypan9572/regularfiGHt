const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

const W = canvas.width
const H = canvas.height

let gravity = 0.7
let cameraX = 0

// ASSETS

const assets = {

far:new Image(),
mid:new Image(),
near:new Image(),

player:new Image(),
enemy:new Image()

}

assets.far.src="assets/bg_far.png"
assets.mid.src="assets/bg_mid.png"
assets.near.src="assets/bg_near.png"

assets.player.src="assets/player.png"
assets.enemy.src="assets/enemy.png"

// PLAYER CLASS

class Fighter{

constructor(x){

this.x=x
this.y=H-200

this.vx=0
this.vy=0

this.w=80
this.h=80

this.damage=0

}

update(){

this.vy+=gravity

this.x+=this.vx
this.y+=this.vy

this.vx*=0.9

if(this.y>H-200){
this.y=H-200
this.vy=0
}

}

draw(img){

ctx.drawImage(img,this.x,this.y,this.w,this.h)

}

}

const player = new Fighter(200)
const enemy = new Fighter(800)

let keys={}

document.addEventListener("keydown",e=>keys[e.key]=true)
document.addEventListener("keyup",e=>keys[e.key]=false)

function controls(){

if(keys["a"]) player.vx=-7
if(keys["d"]) player.vx=7

if(keys["w"] && player.vy===0)
player.vy=-15

}

let attacks=[]

// typing attacks

document.addEventListener("keypress",e=>{

attacks.push({

x:player.x,
y:player.y,
vx:12,
text:e.key

})

})

function updateAttacks(){

attacks.forEach(a=>{

a.x+=a.vx

if(Math.abs(a.x-enemy.x)<40){

enemy.vx=6+enemy.damage*0.1
enemy.vy=-6

enemy.damage+=5

}

})

}

function drawAttacks(){

ctx.font="22px monospace"

attacks.forEach(a=>{

ctx.fillStyle="#6cf"

ctx.fillText(a.text,a.x,a.y)

})

}

// PARALLAX

function drawParallax(){

ctx.drawImage(assets.far,-cameraX*0.2,0)
ctx.drawImage(assets.mid,-cameraX*0.5,0)
ctx.drawImage(assets.near,-cameraX,0)

}

// GAME LOOP

function game(){

controls()

player.update()
enemy.update()

cameraX = player.x - W/3

ctx.clearRect(0,0,W,H)

ctx.save()

ctx.translate(-cameraX,0)

drawParallax()

player.draw(assets.player)
enemy.draw(assets.enemy)

updateAttacks()
drawAttacks()

ctx.restore()

requestAnimationFrame(game)

}

game()
