/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Devon
 * Created on: Mar 2026
 * This program generates 2 random numbers, then chooses which one is bigger than the other.
*/

// the variables
let number1 = 0
let number2 = 0

// random number generate
number1 = randint(0, 99)
number2 = randint(0, 99)

// show happy face at the start
basic.showIcon(IconNames.Happy)

// when A is pressed start the program
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    basic.pause(500)
    basic.showString("#1")
    basic.showNumber(number1)
    basic.showIcon(IconNames.Happy)
})

// when B is pressed do the same as A
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    basic.pause(500)
    basic.showString("#2")
    basic.showNumber(number2)
    basic.showIcon(IconNames.Happy)
})
