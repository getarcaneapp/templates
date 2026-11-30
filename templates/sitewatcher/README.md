# SiteWatcher

SiteWatcher monitors website availability and response times, TLS certificates, and domain registration expiry. It can publish status pages for selected sites.

## Deployment

1. Deploy the template. The web interface binds to the Docker host's loopback address on port 8080 by default. Use a reverse proxy with HTTPS for remote access, or set `BIND_ADDRESS` and `PORT` for your network.
2. Create the first owner account by running `sitewatcher setup` in a console attached to the `sitewatcher` container, or run `docker compose exec sitewatcher sitewatcher setup` on the Docker host in the stack directory. Follow the prompts.
3. Open the web interface and add the sites you want to monitor.

The web service and worker share a SQLite database in the `data` volume. Keep one worker per database. The upstream image is pinned to a published commit tag. When updating, use the same image tag for both services.
