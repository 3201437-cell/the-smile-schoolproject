@namespace
class SpriteKind:
    ammo = SpriteKind.create()
    sprite1 = SpriteKind.create()
    sprite2 = SpriteKind.create()
    sprite3 = SpriteKind.create()
    sprite4 = SpriteKind.create()
    sprite5 = SpriteKind.create()
    sprite6 = SpriteKind.create()
    sprite7 = SpriteKind.create()
    sprite8 = SpriteKind.create()
    sprite9 = SpriteKind.create()
    sprite10 = SpriteKind.create()
"""

Yay!

"""

def on_on_overlap(sprite, otherSprite):
    global Ammo
    sprites.destroy(mySprite2)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite2, on_on_overlap)

def on_b_pressed():
    global projectile
    if Ammo > 0:
        projectile = sprites.create_projectile_from_sprite(img("""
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
                """),
            mySprite,
            Render.get_attribute(Render.attribute.DIR_X) * 100,
            Render.get_attribute(Render.attribute.DIR_Y) * 100)
controller.B.on_event(ControllerButtonEvent.PRESSED, on_b_pressed)

def on_a_pressed():
    info.start_countdown(5)
    Render.move_with_controller(2)
    pause(5000)
    Render.move_with_controller(1)
    info.start_countdown(5)
    pause(5000)
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

def on_on_overlap2(sprite11, otherSprite2):
    global Ammo
    sprites.destroy(MySprite9)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite9, on_on_overlap2)

def on_on_overlap3(sprite12, otherSprite3):
    global Ammo
    sprites.destroy(MySprite6)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite6, on_on_overlap3)

def on_countdown_end():
    pass
info.on_countdown_end(on_countdown_end)

def on_on_zero(status):
    game.game_over(True)
statusbars.on_zero(StatusBarKind.enemy_health, on_on_zero)

def on_on_overlap4(sprite13, otherSprite4):
    global Ammo
    sprites.destroy(MySprite8)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite8, on_on_overlap4)

def on_on_overlap5(sprite14, otherSprite5):
    global Ammo
    sprites.destroy(MySprite5)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite5, on_on_overlap5)

def on_life_zero():
    pass
info.on_life_zero(on_life_zero)

def on_on_overlap6(sprite15, otherSprite6):
    global Ammo
    sprites.destroy(MySprite10)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite10, on_on_overlap6)

def on_on_overlap7(sprite16, otherSprite7):
    global Ammo
    sprites.destroy(MySprite4)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite4, on_on_overlap7)

def on_on_overlap8(sprite17, otherSprite8):
    global Ammo
    sprites.destroy(MySprite1)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite1, on_on_overlap8)

def on_on_overlap9(sprite18, otherSprite9):
    global Ammo
    sprites.destroy(MySprite7)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite7, on_on_overlap9)

def on_on_overlap10(sprite19, otherSprite10):
    global Ammo, mySprite11
    Ammo += -1
    sprites.destroy(mySprite11)
    statusbar2.value += -1
    info.change_life_by(-1)
    mySprite11 = sprites.create(img("""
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
            """),
        SpriteKind.enemy)
    tiles.place_on_random_tile(mySprite11, assets.tile("""
        myTile5
        """))
sprites.on_overlap(SpriteKind.projectile, SpriteKind.enemy, on_on_overlap10)

def on_on_overlap11(sprite20, otherSprite11):
    music.stop_all_sounds()
    game.game_over(False)
sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_on_overlap11)

def on_on_overlap12(sprite21, otherSprite12):
    global Ammo
    sprites.destroy(mySprite3)
    Ammo += 1
    info.change_life_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.sprite3, on_on_overlap12)

projectile: Sprite = None
Ammo = 0
mySprite11: Sprite = None
MySprite10: Sprite = None
MySprite9: Sprite = None
MySprite8: Sprite = None
MySprite7: Sprite = None
MySprite6: Sprite = None
MySprite5: Sprite = None
MySprite4: Sprite = None
mySprite3: Sprite = None
mySprite2: Sprite = None
MySprite1: Sprite = None
mySprite: Sprite = None
statusbar2: StatusBarSprite = None
music.play(music.string_playable("E G C G E G C G ", 82),
    music.PlaybackMode.LOOPING_IN_BACKGROUND)
music.set_volume(255)
game.show_long_text("Turn volume fully up for the best experience!",
    DialogLayout.FULL)
game.show_long_text("You find yourself in some strange maze, the only way to escape is to strike the monster that lies within five times. Find Ammo Orbs around the map, and fire them using the button B/E. You can also sprint by tapping the button A/Q. Good luck, and do your best to survive.",
    DialogLayout.FULL)
difficulty = game.ask_for_number("1=Easy 2=Normal 3=Hard", 1)
music.stop_all_sounds()
pause(3000)
myPlayer = Render.get_render_sprite_variable()
pathfinding.start_enemies_following_player_with_speed(myPlayer, 25)
spriteutils.set_life_image(img("""
    . . . . . . .
    . . . 5 . . .
    . . 3 7 5 . .
    . . 3 7 5 . .
    . . 3 7 5 . .
    . . 3 7 5 . .
    . . 3 7 5 . .
    . . 3 3 5 . .
    """))
info.set_life(0)
Render.set_attribute(Render.attribute.WALL_ZSCALE, 2)
Render.move_with_controller(1)
Render.change_brightness(0.5, 0.5)
statusbar2 = statusbars.create(99, 3, StatusBarKind.enemy_health)
statusbar2.position_direction(CollisionDirection.TOP)
statusbar2.max = 5
statusbar2.set_status_bar_flag(StatusBarFlag.SMOOTH_TRANSITION, True)
mySprite = Render.get_render_sprite_variable()
scene.set_background_image(img("""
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
    """))
tiles.set_current_tilemap(tilemap("""
    level1
    """))
tiles.place_on_random_tile(mySprite, assets.tile("""
    myTile7
    """))
MySprite1 = sprites.create(img("""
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
        """),
    SpriteKind.sprite1)
mySprite2 = sprites.create(img("""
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
        """),
    SpriteKind.sprite2)
mySprite3 = sprites.create(img("""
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
        """),
    SpriteKind.sprite3)
MySprite4 = sprites.create(img("""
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
        """),
    SpriteKind.sprite4)
MySprite5 = sprites.create(img("""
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
        """),
    SpriteKind.sprite5)
MySprite6 = sprites.create(img("""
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
        """),
    SpriteKind.sprite6)
MySprite7 = sprites.create(img("""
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
        """),
    SpriteKind.sprite7)
MySprite8 = sprites.create(img("""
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
        """),
    SpriteKind.sprite8)
MySprite9 = sprites.create(img("""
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
        """),
    SpriteKind.sprite9)
MySprite10 = sprites.create(img("""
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
        """),
    SpriteKind.sprite10)
tiles.place_on_tile(MySprite1, tiles.get_tile_location(4, 20))
tiles.place_on_tile(mySprite2, tiles.get_tile_location(27, 22))
tiles.place_on_tile(mySprite3, tiles.get_tile_location(3, 15))
tiles.place_on_tile(MySprite4, tiles.get_tile_location(10, 8))
tiles.place_on_tile(MySprite5, tiles.get_tile_location(1, 6))
tiles.place_on_tile(MySprite6, tiles.get_tile_location(20, 11))
tiles.place_on_tile(MySprite7, tiles.get_tile_location(28, 17))
tiles.place_on_tile(MySprite8, tiles.get_tile_location(14, 15))
tiles.place_on_tile(MySprite9, tiles.get_tile_location(25, 3))
tiles.place_on_tile(MySprite10, tiles.get_tile_location(17, 21))
mySprite11 = sprites.create(img("""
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
        """),
    SpriteKind.enemy)
tiles.place_on_random_tile(mySprite11, assets.tile("""
    myTile5
    """))
animation.run_image_animation(MySprite1,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(mySprite2,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(mySprite3,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(MySprite4,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(MySprite5,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(MySprite6,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(MySprite7,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(MySprite8,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(MySprite9,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
animation.run_image_animation(MySprite10,
    [img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """),
        img("""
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
            """)],
    200,
    True)
if difficulty == 1:
    Render.toggle_view_mode()
if difficulty == 3:
    pathfinding.start_enemies_following_player_with_speed(myPlayer, 35)
if difficulty == 4:
    pathfinding.start_enemies_following_player_with_speed(myPlayer, 100)

def on_on_update():
    pass
game.on_update(on_on_update)

def on_forever():
    if spriteutils.distance_between(mySprite, mySprite11) < 150:
        music.set_volume(255)
        music.play(music.string_playable("C - F - C - F - ", 200),
            music.PlaybackMode.IN_BACKGROUND)
        pause(2350)
    else:
        music.set_volume(202)
        music.play(music.string_playable("C - D - C - D - ", 200),
            music.PlaybackMode.IN_BACKGROUND)
        pause(2350)
forever(on_forever)
