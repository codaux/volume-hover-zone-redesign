# Volume Hover Zone Redesign

A plain HTML, CSS, and JavaScript demo for a micro interaction UX case study.

## Problem

Some web video players reveal the volume slider only while the pointer is directly over the volume icon or the exact slider. When there is a small gap between those elements, the slider can disappear while the user is moving toward it.

## Solution

The After version wraps the volume icon and slider in a moderately larger invisible hover target. The active area adds about a small amount of padding around the visible control and uses a 200 ms hide delay, so normal cursor movement does not accidentally dismiss the slider.

## How to run

Open `index.html` in a browser.

No build step, dependencies, framework, video file, or paid assets are required. The project is ready to publish with GitHub Pages as a static site.

## What this demonstrates as a UX interaction project

- A focused micro interaction improvement.
- A before and after comparison of the same video player control.
- How invisible hit targets can improve precision without changing the visual UI.
- How a short delay can make controls feel more forgiving.
- A portfolio-ready presentation of a small but meaningful usability fix.
