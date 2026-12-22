# Me Best Seat — Android-first PWA MVP

This version is designed to be developed and tested from an Android phone. It uses plain HTML, CSS and JavaScript with a canvas-based geometric perspective illustration. It has no AI dependency, no API key and no external JavaScript libraries.

## Run / publish
A PWA must be served over HTTPS (or localhost) to install and use its service worker. Easiest phone-first route:
1. Create a GitHub repository named `me-best-seat`.
2. Upload all files and folders from this project.
3. In repository Settings → Pages, choose deploy from branch, `main`, `/root`.
4. Wait for GitHub Pages to publish the HTTPS site.
5. Open the published link in Chrome on Android → menu (⋮) → Install app / Add to Home screen.

You can do the upload and settings from GitHub's Android app or mobile browser. No Windows computer is needed.

## What is included
- Responsive mobile-first interface.
- Tap-to-select 10 × 16 seat map.
- Geometric seat distance and angle calculations.
- Canvas-based perspective illustration that redraws locally.
- Up to three seat comparison labels.
- Editable sample hall dimensions.
- PWA manifest and service worker for basic offline caching.

## Accuracy warning
The hall is sample data only and is NOT a measured PVR INOX auditorium. The perspective image is an illustrative canvas rendering, not a calibrated photograph or a full optical simulation. Distance and angles are calculated from the sample geometry. No seat availability, sound quality, obstruction score, trailer or booking connection is included.

For a real pilot hall, obtain permission and measure screen size/position, seat coordinates, row elevation/curvature and camera reference points. Record provenance and validate the rendered view against real photographs. Do not claim a hall is verified until it passes this process.

## Business plan roles
- CTO/Product Architect: product, architecture and delivery.
- Chief Business Officer: pricing, revenue, cinema partnerships and public launch.
- Cinema Partnerships/Sales: secure pilot venues and data permissions.
- 3D/Spatial Engineer: geometry and calibration.
- QA: test on Android devices and compare against measured references.

## Usage limits
The running app makes no AI requests. ChatGPT conversation usage is separate and cannot be controlled by this project.
