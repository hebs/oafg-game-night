# OAFG Game Night

A shared game-night picker with two editable wheels. Game-list changes are saved on the server, so everyone sees the same choices across browsers and devices.

## Run locally

```bash
npm install
npm start
```

Open <http://localhost:8787>.

## Docker

```bash
docker compose up -d --build
```

Wheel data is stored in `data/wheels.json`, mounted at `/data/wheels.json` in the container.
