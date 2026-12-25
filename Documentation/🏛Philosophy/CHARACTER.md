# Character — Dragon Tycoon

← [Repo README](../../README.md)

## What it cares about

It cares that the game is the same on all screens. "EVERYTHING IS PER SECOND, NOT PER FRAME" (`index.html:222`). On a 120 Hz screen the figure once ran two times as fast.

## Its voice

- "you could stand on a box with your feet and not collect it"
- "the only canvas game in the collection could not be played on the machine it was written on"

## Odd choices

- The figure has a black hat, blonde hair, blue trousers and Rubik's-cube shoes, all drawn with `fillRect`.
- Loops run backwards because removing a box in `forEach` skipped the next one.
