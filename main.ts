namespace SpriteKind {
    export const ammo = SpriteKind.create()
    export const sprite1 = SpriteKind.create()
    export const sprite2 = SpriteKind.create()
    export const sprite3 = SpriteKind.create()
    export const sprite4 = SpriteKind.create()
    export const sprite5 = SpriteKind.create()
    export const sprite6 = SpriteKind.create()
    export const sprite7 = SpriteKind.create()
    export const sprite8 = SpriteKind.create()
    export const sprite9 = SpriteKind.create()
    export const sprite10 = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite3, function (sprite21, otherSprite12) {
    sprites.destroy(mySprite3)
    Ammo += 1
    info.changeLifeBy(1)
})
// Yay!
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite2, function (sprite, otherSprite) {
    sprites.destroy(mySprite2)
    Ammo += 1
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite8, function (sprite13, otherSprite4) {
    sprites.destroy(MySprite8)
    Ammo += 1
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite10, function (sprite15, otherSprite6) {
    sprites.destroy(MySprite10)
    Ammo += 1
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite20, otherSprite11) {
    music.stopAllSounds()
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite7, function (sprite18, otherSprite9) {
    sprites.destroy(MySprite7)
    Ammo += 1
    info.changeLifeBy(1)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Ammo > 0) {
        projectile = sprites.createProjectileFromSprite(img`
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . 1 . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . 
            `, mySprite, Render.getAttribute(Render.attribute.dirX) * 100, Render.getAttribute(Render.attribute.dirY) * 100)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite4, function (sprite16, otherSprite7) {
    sprites.destroy(MySprite4)
    Ammo += 1
    info.changeLifeBy(1)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    info.startCountdown(5)
    Render.moveWithController(2)
    pause(5000)
    Render.moveWithController(1)
    info.startCountdown(5)
    pause(5000)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite9, function (sprite11, otherSprite2) {
    sprites.destroy(MySprite9)
    Ammo += 1
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite19, otherSprite10) {
    Ammo += -1
    sprites.destroy(mySprite11)
    statusbar2.value += -1
    info.changeLifeBy(-1)
    mySprite11 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . 1 . . . . . . . . . . . . . 1 
        . 1 . . . . . . . . . . . . . 1 
        . 1 1 . . . 2 2 . 2 2 . . . 1 1 
        . 1 1 1 . . 2 2 . 2 2 . . 1 1 1 
        . 1 . 1 1 . . . . . . . 1 1 . 1 
        . . 1 . 1 1 . . . . . 1 1 . 1 . 
        . . 1 . 1 1 1 . . . 1 1 1 . 1 . 
        . . 1 1 . 1 1 1 1 1 1 1 . 1 1 . 
        . . 1 1 . . . 1 1 1 . . . 1 1 . 
        . . . 1 . . . . . . . . . 1 . . 
        . . . . 1 . . . . . . . 1 . . . 
        . . . . 1 . . . . . . . 1 . . . 
        . . . . . 1 . . 1 . . 1 . . . . 
        . . . . . . 1 1 1 1 1 . . . . . 
        . . . . . . . 1 1 1 . . . . . . 
        `, SpriteKind.Enemy)
    tiles.placeOnRandomTile(mySprite11, assets.tile`myTile5`)
})
info.onCountdownEnd(function () {
	
})
statusbars.onZero(StatusBarKind.EnemyHealth, function (status) {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite6, function (sprite12, otherSprite3) {
    sprites.destroy(MySprite6)
    Ammo += 1
    info.changeLifeBy(1)
})
info.onLifeZero(function () {
	
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite5, function (sprite14, otherSprite5) {
    sprites.destroy(MySprite5)
    Ammo += 1
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.sprite1, function (sprite17, otherSprite8) {
    sprites.destroy(MySprite1)
    Ammo += 1
    info.changeLifeBy(1)
})
let projectile: Sprite = null
let Ammo = 0
let mySprite11: Sprite = null
let MySprite10: Sprite = null
let MySprite9: Sprite = null
let MySprite8: Sprite = null
let MySprite7: Sprite = null
let MySprite6: Sprite = null
let MySprite5: Sprite = null
let MySprite4: Sprite = null
let mySprite3: Sprite = null
let mySprite2: Sprite = null
let MySprite1: Sprite = null
let mySprite: Sprite = null
let statusbar2: StatusBarSprite = null
music.play(music.stringPlayable("E G C G E G C G ", 82), music.PlaybackMode.LoopingInBackground)
music.setVolume(255)
game.showLongText("Turn volume fully up for the best experience!", DialogLayout.Full)
game.showLongText("You find yourself in some strange maze, the only way to escape is to strike the monster that lies within five times. Find Ammo Orbs around the map, and fire them using the button B/E. You can also sprint by tapping the button A/Q. Good luck, and do your best to survive.", DialogLayout.Full)
let difficulty = game.askForNumber("1=Easy 2=Normal 3=Hard", 1)
music.stopAllSounds()
pause(3000)
let myPlayer = Render.getRenderSpriteVariable()
pathfinding.startEnemiesFollowingPlayerWithSpeed(myPlayer, 25)
spriteutils.setLifeImage(img`
    . . . . . . . 
    . . . 5 . . . 
    . . 3 7 5 . . 
    . . 3 7 5 . . 
    . . 3 7 5 . . 
    . . 3 7 5 . . 
    . . 3 7 5 . . 
    . . 3 3 5 . . 
    `)
info.setLife(0)
Render.setAttribute(Render.attribute.wallZScale, 2)
Render.moveWithController(1)
Render.changeBrightness(0.5, 0.5)
statusbar2 = statusbars.create(99, 3, StatusBarKind.EnemyHealth)
statusbar2.positionDirection(CollisionDirection.Top)
statusbar2.max = 5
statusbar2.setStatusBarFlag(StatusBarFlag.SmoothTransition, true)
mySprite = Render.getRenderSpriteVariable()
scene.setBackgroundImage(img`
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `)
tiles.setCurrentTilemap(tilemap`level1`)
tiles.placeOnRandomTile(mySprite, assets.tile`myTile7`)
MySprite1 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite1)
mySprite2 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite2)
mySprite3 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite3)
MySprite4 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite4)
MySprite5 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite5)
MySprite6 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite6)
MySprite7 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite7)
MySprite8 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite8)
MySprite9 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite9)
MySprite10 = sprites.create(img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `, SpriteKind.sprite10)
tiles.placeOnTile(MySprite1, tiles.getTileLocation(4, 20))
tiles.placeOnTile(mySprite2, tiles.getTileLocation(27, 22))
tiles.placeOnTile(mySprite3, tiles.getTileLocation(3, 15))
tiles.placeOnTile(MySprite4, tiles.getTileLocation(10, 8))
tiles.placeOnTile(MySprite5, tiles.getTileLocation(1, 6))
tiles.placeOnTile(MySprite6, tiles.getTileLocation(20, 11))
tiles.placeOnTile(MySprite7, tiles.getTileLocation(28, 17))
tiles.placeOnTile(MySprite8, tiles.getTileLocation(14, 15))
tiles.placeOnTile(MySprite9, tiles.getTileLocation(25, 3))
tiles.placeOnTile(MySprite10, tiles.getTileLocation(17, 21))
mySprite11 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . 1 . . . . . . . . . . . . . 1 
    . 1 . . . . . . . . . . . . . 1 
    . 1 1 . . . 2 2 . 2 2 . . . 1 1 
    . 1 1 1 . . 2 2 . 2 2 . . 1 1 1 
    . 1 . 1 1 . . . . . . . 1 1 . 1 
    . . 1 . 1 1 . . . . . 1 1 . 1 . 
    . . 1 . 1 1 1 . . . 1 1 1 . 1 . 
    . . 1 1 . 1 1 1 1 1 1 1 . 1 1 . 
    . . 1 1 . . . 1 1 1 . . . 1 1 . 
    . . . 1 . . . . . . . . . 1 . . 
    . . . . 1 . . . . . . . 1 . . . 
    . . . . 1 . . . . . . . 1 . . . 
    . . . . . 1 . . 1 . . 1 . . . . 
    . . . . . . 1 1 1 1 1 . . . . . 
    . . . . . . . 1 1 1 . . . . . . 
    `, SpriteKind.Enemy)
tiles.placeOnRandomTile(mySprite11, assets.tile`myTile5`)
animation.runImageAnimation(
MySprite1,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
mySprite2,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
mySprite3,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
MySprite4,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
MySprite5,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
MySprite6,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
MySprite7,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
MySprite8,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
MySprite9,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
animation.runImageAnimation(
MySprite10,
[img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . 1 1 3 3 3 3 3 1 1 1 1 . . 
    . 1 3 3 3 3 3 3 3 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 3 3 3 3 1 1 . . . 
    . . 1 1 3 3 3 3 3 3 3 3 1 . . 
    . 1 1 1 1 3 3 3 3 3 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 1 3 3 3 1 . 
    . 1 1 1 1 1 1 1 1 3 3 3 1 1 . 
    . . 1 1 1 1 1 1 1 3 3 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 3 3 1 1 3 1 1 1 . 
    . . 1 1 3 3 3 3 3 3 3 1 1 . . 
    . . . 1 1 3 3 3 3 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 1 3 3 1 1 1 1 1 1 1 1 1 . 
    . . 1 3 3 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `,img`
    . . . . . . . . . . . . . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 3 3 1 1 1 1 1 1 1 . . 
    . 1 1 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 3 1 1 1 1 1 1 1 1 . 
    . 1 3 3 3 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 3 3 1 1 1 1 1 1 1 1 1 1 . 
    . 1 1 1 1 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 . . . . 
    . . . . . . . . . . . . . . . 
    `],
200,
true
)
if (difficulty == 1) {
    Render.toggleViewMode()
}
if (difficulty == 3) {
    pathfinding.startEnemiesFollowingPlayerWithSpeed(myPlayer, 35)
}
if (difficulty == 4) {
    pathfinding.startEnemiesFollowingPlayerWithSpeed(myPlayer, 100)
}
game.onUpdate(function () {
	
})
forever(function () {
    if (spriteutils.distanceBetween(mySprite, mySprite11) < 150) {
        music.setVolume(255)
        music.play(music.stringPlayable("C - F - C - F - ", 200), music.PlaybackMode.InBackground)
        pause(2350)
    } else {
        music.setVolume(202)
        music.play(music.stringPlayable("C - D - C - D - ", 200), music.PlaybackMode.InBackground)
        pause(2350)
    }
})
