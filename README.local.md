# Run Return locally

From this directory with Docker Desktop running:

```sh
docker compose --env-file /dev/null up --build -d --wait
```

Open <http://127.0.0.1:2224/> for the map, or <http://127.0.0.1:2224/opencall/> for the open call. Stop the local app with `docker compose --env-file /dev/null stop`.

This setup serves the backed-up `dump.json` at `/api` and binds only to localhost. The file is mounted read-only and loaded at startup; restart the service after updating it (`docker compose --env-file /dev/null restart web`). It is one MongoDB state document, not a backup of all collection records. The local service does not connect to MongoDB, poll trackers, or send Telegram messages. Neither `.env` nor the tracker snapshot is built into the image. Keep the snapshot and production credentials private.

The browser still loads Leaflet and map tiles from third parties, so map rendering requires Internet access. The production entry point (`index.js`) is unchanged.
