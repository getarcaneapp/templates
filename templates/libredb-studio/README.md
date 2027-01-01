# LibreDB Studio

An open-source (MIT) SQL IDE that runs in the browser. It connects to databases you already have; a small sample database is included.

## Deployment

The web interface binds to loopback by default. Open `http://localhost:3000` on the Docker host or through an SSH tunnel.

Sign in as `admin@libredb.org`. Without an `ADMIN_PASSWORD`, one is generated on the first start and printed once to the container log. Studio keeps the account in its volume from then on, so a later change of `ADMIN_PASSWORD` does not change the password.

For access from the LAN over plain HTTP, set `BIND_ADDRESS` to a trusted interface and `AUTH_COOKIE_SECURE=false`. Otherwise the browser drops the session cookie and the login page comes back. The cookie then travels unencrypted, so put an HTTPS reverse proxy in front for remote access and leave `AUTH_COOKIE_SECURE` empty there.

To reach a database in another Compose project, put both on a shared network and use the container name as the host. `localhost` is the Studio container itself.

Connections, saved queries and accounts are in the `libredb-studio-data` volume, together with the key that seals the saved passwords. Back it up as a whole. 1 GB of memory suits a small team; raise `MEMORY_LIMIT` for very large results.

[Upstream documentation](https://github.com/libredb/libredb-studio/tree/main/docs).
