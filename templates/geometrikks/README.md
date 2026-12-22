# GeoMetrikks

GeoMetrikks reads reverse proxy access logs, geolocates each request with MaxMind GeoLite2, and shows a live map, searchable logs and traffic analytics. It can also show CrowdSec decisions.

## Deployment

Before the first deployment, edit `.env` in Arcane or copy `.env.example` to `.env`:

1. Set new values for `APP_ADMIN_PASSWORD` and `DB_PASSWORD`. PostgreSQL applies `DB_PASSWORD` only when it creates its volume, so changing it later in `.env` alone breaks the connection.
2. Add your free `MAXMINDDB_USER_ID`, `MAXMINDDB_LICENSE_KEY` and `MAP_CARTO_API_KEY` using the [GeoLite2 and CARTO guide](https://geometrikks.dev/docs/get-started/geolite2/). Without a GeoLite2 database, the web UI starts but reads no logs.
3. Set `ACCESS_LOG_DIR` to the host folder with your proxy logs. Compose mounts it read-only at `/var/log/access`. Set `LOGPARSER_LOG_PATHS` to the container log path starting with `/var/log/access/`. Set `PUID` and `PGID` so GeoMetrikks can read the files. Set `LOGPARSER_SERVER_NAME` to a name of your choice.
4. Check your proxy log format. GeoMetrikks reads [Traefik](https://geometrikks.dev/docs/sources/traefik/) and Caddy JSON access logs as they are. [nginx](https://geometrikks.dev/docs/sources/nginx/), SWAG and Nginx Proxy Manager need a log format change. Behind a CDN or another proxy, see [proxy setup](https://geometrikks.dev/docs/sources/proxy-setup/).
5. Deploy in Arcane or run `docker compose up -d`. Open `http://127.0.0.1:8000` on the Docker host. Sign in with `APP_ADMIN_USER` and `APP_ADMIN_PASSWORD`. To change the address or port, set `BIND_ADDRESS` and `APP_PORT`. Behind an HTTPS reverse proxy, add `APP_SESSION_SECURE=true` to `.env`.
6. Open Settings > Status to check that GeoMetrikks can read the log file. Reading starts at the end of the file, so only new requests appear. GeoMetrikks skips private IP addresses, so test with a request from a public IP address.

All `.env` values reach GeoMetrikks, so you can add any setting from the [configuration reference](https://geometrikks.dev/docs/reference/configuration/).

Named volumes keep your data across restarts, image updates and `docker compose down`. PostgreSQL with TimescaleDB and PostGIS uses `timescale-data` without a published port, `geoip-data` stores GeoLite2 files, and `app-logs` stores application logs. Back up the database before updating. Only `docker compose down -v` or Arcane's **Destroy** action with "Remove volumes (Warning: Data will be lost)" selected removes those volumes and their data.

Upstream: [Quickstart](https://geometrikks.dev/docs/get-started/quickstart/) and [source](https://github.com/GilbN/geometrikks).
