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

## Support St. Jude Children’s Research Hospital

I’m raising funds for St. Jude to help support its mission: advancing cures and prevention for pediatric catastrophic diseases while ensuring families never receive a bill from St. Jude for treatment, travel, housing, or food.

[Donate to my St. Jude fundraiser](https://fundraising.stjude.org/site/TR?px=9314303&fr_id=162728&pg=personal)
