# Kyiv Metro in 3D

An interactive 3D model of the Kyiv metro in the browser: stations, tunnels, escalators, passages and exits, placed from map data and reference station depths.

## Features

- View the whole network, a single line with its depth profile, or one station.
- Ride a train from any station to any other, including transfers.
- Walk through a station and take the escalator up to the street.
- See the city above every station: about 18,000 building outlines within roughly 650 m, plus roads and trees.
- See the Southern Bridge, the Metro Bridge and the future extension to Vynohradar.

The interface is in Ukrainian.

## Running locally

There is no build step. Any static server works:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from disk will not work, because the page loads JSON files. three.js r128 and the Onest font are loaded from CDNs.

## Structure

| File | Contents |
|---|---|
| `index.html` | markup, styles, accuracy notes |
| `app.js` | scene, tunnels, trains, rides, walk mode, interface |
| `halls.js` | station interiors |
| `city.js` | buildings, roads, cars |
| `data.json` | generated network model |
| `city.json`, `city/*.json` | generated buildings and roads, one file per station, loaded on demand |
| `land.jpg` | stylised city map |
| `pipeline/` | scripts that generate the data from the raw files in `pipeline/raw/` |

To regenerate the data:

```
cd pipeline
pip install -r requirements.txt
python3 build.py && python3 solve.py && python3 emit.py && python3 city.py && python3 zones.py
```

## Accuracy

The layout comes from OpenStreetMap and the station depths from Wikipedia. Tunnel profiles between stations, interiors and facades are approximate, and about 40% of the building heights are estimated. At a few stations the exit stairs are simplified. The full list is in the app, behind the info button next to the title.

## Data and sources

- Tracks, stations, exits, buildings, roads and map colours: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), licensed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The licence also covers the derived `data.json`, `city.json`, `city/*.json` and the OpenStreetMap extracts in `pipeline/raw/`.
- Terrain: SRTM via [Open Topo Data](https://www.opentopodata.org/), and [Open-Meteo](https://open-meteo.com/).
- Station depths and descriptions: [Wikipedia](https://en.wikipedia.org/wiki/List_of_Kyiv_Metro_stations).
