input.onButtonPressed(Button.A, function () {
    if (currentMood > 0) {
        currentMood += -1
    }
})
function showMoodLights () {
    if (currentMood == 0) {
        basic.showIcon(IconNames.Sad)
    } else if (currentMood == 1) {
        basic.showIcon(IconNames.Asleep)
    } else if (currentMood == 2) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showLeds(`
            . # # # .
            . # . # .
            . . . # .
            . . . . .
            . . # . .
            `)
    }
}
input.onButtonPressed(Button.B, function () {
    if (currentMood < 2) {
        currentMood += 1
    }
})
function showMoodServo () {
    if (currentMood == 0) {
        motor.servo(motor.Servos.S1, 0)
    } else if (currentMood == 1) {
        motor.servo(motor.Servos.S1, 45)
    } else if (currentMood == 2) {
        motor.servo(motor.Servos.S1, 90)
    }
}
let currentMood = 0
currentMood = 1
basic.forever(function () {
    if (currentMood == 0) {
        basic.showIcon(IconNames.Sad)
    } else if (currentMood == 1) {
        basic.showIcon(IconNames.Asleep)
    } else if (currentMood == 2) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showLeds(`
            . # # # .
            . # . # .
            . . . # .
            . . . . .
            . . # . .
            `)
    }
})
