# Sort Rush: Save the Creek

![Tablet gameplay screenshot](assets/screenshot.png)

Catch falling waste and sort it into landfill, recycling, compost, or e-waste. Keep the creek clean until the timer runs out.

| Mode | Rules |
| --- | --- |
| Kid Explorer | 90 seconds, one piece at a time, one turn for Fit pieces, and a highlight when lined up with the right bin |
| Rush Racer | 75 seconds, faster pieces, no bin hints, and two pieces after the warm-up |

Six active spills end a run. A correct sort clears one spill. Quick drops, specials, storm sorts, and sorting streaks earn extra points. The results screen tracks accuracy, longest streak, total spills made, specials sorted, and storm sorts. The game saves the best score for each mode on the device.

## How to play

- Read the item name and tap a bin to send the piece straight there. The game uses a fixed set of sorting categories. Local waste rules can vary.
- Pieces marked **Fit** have a yellow tab. Compare **Now** and **Match this**, then tap **Turn** or press **↑** until the tabs match. Pieces marked **Cleanup** clear up to two spills when sorted correctly.
- A four-second warning leads into a ten-second storm surge. Pieces fall and arrive faster during the surge, and correct sorts earn extra points.
- Use **←** and **→** to steer with a keyboard, and press **Space** to drop into the current lane.
- In Rush Racer, tap the other piece, use **Switch piece**, or press **Q** or **E**. The **P** or **Escape** key pauses, and **M** toggles sound.

The landscape layout puts piece information beside the falling lanes. Portrait puts it below the lanes.

## Run it

Open `index.html` in a browser. For local hosting, run `python3 -m http.server --directory .` and visit `http://localhost:8000`. Artwork and fonts are bundled for offline play.

## Android APK

Install the bundled `SortRush.apk` for offline play. This build uses a different debug signing key, so Android requires a fresh install if you have the previous APK installed.

Run `cd android && ./gradlew assembleDebug` to build from source. The output is `android/app/build/outputs/apk/debug/app-debug.apk`.

## Tests

Run `node --test tests/*.test.mjs`.
