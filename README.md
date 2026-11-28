# Sort Rush: Save the Creek

![Tablet gameplay screenshot](assets/screenshot.png)

Catch falling waste and sort it into landfill, recycling, compost, or e-waste. Keep the creek clean until the timer runs out.

| Mode | Rules |
| --- | --- |
| Kid Explorer | 90 seconds, one piece at a time, a turn count, and a highlight when lined up with the right bin |
| Rush Racer | 75 seconds, faster pieces, no bin hints, and two pieces after the warm-up |

Six spills end a run. Each correct sort clears one spill. Quick drops and sorting streaks earn extra points. The game saves the best score for each mode on the device.

## How to play

- Read the item name and choose a bin. The game uses a fixed set of sorting categories. Local waste rules can vary.
- Compare **Now** and **Match this**. Tap **Turn**, tap the falling piece, or press **↑** to turn it clockwise. Line up the yellow tabs before dropping.
- Tap a bin to send the piece straight there. You can also drag the piece onto a bin, or steer with **←** and **→** and then tap **Drop** or press **Space**.
- In Rush Racer, tap the other piece, use **Switch piece**, or press **Q** or **E**. The **P** or **Escape** key pauses, and **M** toggles sound.

The landscape layout keeps the falling lanes and rotation controls side by side. Portrait puts the controls below the lanes.

## Run it

Open `index.html` in a browser. For local hosting, run `python3 -m http.server --directory .` and visit `http://localhost:8000`. Artwork and fonts are bundled for offline play.

## Android APK

Install the bundled `SortRush.apk` for offline play. This build uses a different debug signing key, so Android requires a fresh install if you have the previous APK installed.

Run `cd android && ./gradlew assembleDebug` to build from source. The output is `android/app/build/outputs/apk/debug/app-debug.apk`.

## Tests

Run `node --test tests/*.test.mjs`.
