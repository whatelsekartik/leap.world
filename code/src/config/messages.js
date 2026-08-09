xd = {
    cN: "carEnterMessage",
    UF: "hiName",
    E9: "welcome",
    M8: "touchWelcome",
    N8: "touchWelcomeFS",
    a6: "pressTToChat",
    Z0: "enableSAB",
    A9: "walking",
    kT: "touchWalking",
    uH: "pointerLock",
    P2: "helpScreen",
    txa: "yell",
    share: "share",
    fullscreen: "fullscreen",
    iT: "touchFullscreen",
    x8: "tab",
    M0: "drivingControls",
    N0: "drivingControlsBoost",
    K8: "touchDrivingControls",
    handbrake: "handbrake",
    Asa: "resetVehicle",
    eO: "emergencyReset",
    O2: "heliStabilizing",
    N2: "heliHelp"
};
TR = {
    [xd.cN]: "Press <b>F</b> to drive. <b>G</b> to get in as a passenger",
    [xd.UF]: "<h1>          Hi $name!          </h1>",
    [xd.E9]: "Welcome to $gameName ! <br><br>Press <b>K</b> to go FULL SCREEN <br><br>and <b>L</b> to capture the mouse(so you can move the mouse beyond the edge of the screen)",
    [xd.M8]: "Welcome to $gameName ! Press <b>K</b> to go FULL SCREEN or icon in upper-right corner",
    [xd.N8]: "Welcome to $gameName !",
    [xd.a6]: "Press <b>T</b> to send a message in chat",
    [xd.Z0]: "SharedArrayBuffer is not enabled",
    [xd.A9]: "Press <b>W</b> <b>A</b> <b>S</b> <b>D</b> to walk",
    [xd.kT]: "Move finger in the lower-left part of the screen to walk",
    [xd.uH]: "Important! Press <b>L</b> to toggle full mouse control.<br><br>L - pointer <u>L</u>ock",
    [xd.P2]: "Hold <b>H</b> to see keyboard controls.<br><br>H - <u>H</u>elp",
    [xd.txa]: "Hold <b>Y</b> to talk to other players. You'll need a microphone obviously.<br><br>Y - <u>Y</u>ELL",
    [xd.share]: "Share the link below to get others to join you in the game!",
    [xd.fullscreen]: "Press <b>K</b> to toggle fullscreen.<br><br>K - full s<u>K</u>reen - ...yeah",
    [xd.iT]: "In upper-right corner press icon to go full screen. Or press here: <b>K</b>",
    [xd.x8]: "Press <b>TAB</b> to see the score in the current round",
    [xd.M0]: "Press <b>W</b> <b>A</b> <b>S</b> <b>D</b> to drive",
    [xd.N0]: "Press <b>J</b> for NITRO. Hold to jump.",
    [xd.K8]: "Move thumbstick on the left to turn left or right",
    [xd.handbrake]: "<b>&nbsp;&nbsp;Spacebar&nbsp;&nbsp;</b> for handbrake",
    [xd.Asa]: "Enjoy the ride! Press <b>X</b> to get your vehicle back straight.",
    [xd.eO]: "Flipped? PRESS <b>X</b>  Hold to return to the road",
    [xd.O2]: "Remember about <b>&nbsp;&nbsp;Spacebar&nbsp;&nbsp;</b> at all times! Hold it to get stabilized!",
    [xd.N2]: "Ready? Now press <b>H</b> to take off!<br><br>...not really. Helicopter has a separate help screen. See it now."
};
UR = {
    desktopTutorialMessages: [xd.UF, xd.E9, xd.A9, xd.uH, xd.P2, xd.share, xd.fullscreen, xd.x8, xd.a6],
    touchTutorialMessages: [xd.UF, xd.M8, xd.kT, xd.share, xd.iT],
    touchTutorialMessagesFS: [xd.UF, xd.N8, xd.kT, xd.share, xd.iT]
};
VR = {
    content: TR,
    types: xd,
    tS: UR
}