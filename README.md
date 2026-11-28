# Sort Rush: Save the Creek

![Gameplay screenshot](assets/screenshot.png)

Sort falling waste into four bins. Turn shaped pieces until they match the target outline. Keep the creek clean before the timer ends.

## Game modes

| Mode | Players | Rules |
| --- | --- | --- |
| Kid Explorer | Kids | 90 seconds, one piece, clear hints, gentle landings |
| Rush Racer | Young adults | 75 seconds, two pieces after the warm-up, faster play, fewer hints |

Both modes use six misses as the pollution limit. A correct sort removes one miss. Quick sorts and combos earn more points.

The game stores the best score for each mode on the device. Fonts and game art are local files. No network connection is necessary after you download the project.

## How to play

- Move the active piece with the arrow buttons or the left and right arrow keys.
- Drag the piece across the play field to steer it.
- Rotate with the rotate button, the up arrow, or a tap on the piece.
- Match the piece to the dashed target outline when one appears.
- Drop with the bin button, the drop button, or the space bar.
- In Rush Racer, tap another piece or use **Q** and **E** to switch pieces.
- Press **P** or **Escape** to pause. Press **M** to toggle sound.

## Run it

Open `index.html` in a browser.

To serve the game locally, run this command:

```sh
python3 -m http.server --directory .
```

Then visit `http://localhost:8000`.

The layout supports laptop screens and tablet screens in portrait or landscape orientation.

## Android APK

Build the debug APK with this command:

```sh
cd android && ./gradlew assembleDebug
```

Output is at `android/app/build/outputs/apk/debug/app-debug.apk` or `SortRush.apk`.

## Tests

Run all tests with this command:

```sh
node --test tests/*.test.mjs
```
