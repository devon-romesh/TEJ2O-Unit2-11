/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Devon
 * Created on: Mar 2026
 * This program generates 2 random numbers, then chooses which one is bigger than the other.
*/

// variables
let number1: number = 0
let number2: number = 0

// setup
basic.clearScreen()
basic.showIcon(IconNames.Happy)

// set the variables 
number1 = randint(0, 99)
number2 = randint(0, 99)

// show number1
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    basic.showString("#1: ")
    basic.showNumber(number1)
    basic.showIcon(IconNames.Happy)
})

// show number2
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    basic.showString("#2: ")
    basic.showNumber(number2)
    basic.showIcon(IconNames.Happy)
})

// check which number is higher then show 
input.onGesture(Gesture.Shake, function () {
    basic.clearScreen()
    basic.showNumber(number1)
    if (number1 > number2)
        // if number1 is higher
        basic.showString(" > ")
    else
        // if number2 is higher
        basic.showString(" < ")
    basic.showNumber(number2)
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
})
