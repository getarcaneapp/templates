# MijaScope

[MijaScope](https://mijascope.pages.dev) builds dashboards from MySQL, MariaDB, PostgreSQL and SQLite. It only reads your databases, and keeps its own users and dashboards in one volume. Its own screens say Mijhar, its original name.

## Deployment

1. Change `APP_PORT` if port 8080 is already in use.
2. Deploy the project and open `http://<your-server-address>:8080`.
3. Create your account. **The first account is the administrator**, so do it before other people can reach the page.
4. Open **Databases**, add yours, then create a project and its first dashboard. For a database on this server, the host is `host.docker.internal`.

Sign-in works at the server's network address, at `localhost` and at a name that ends in `.local`. For a domain name or HTTPS, set `PUBLIC_URL` to the exact address people open, such as `https://bi.example.com`.

PostgreSQL and SQLite addresses come from the environment. Add a line such as `SALES_DB_URL: postgres://reader:password@db:5432/sales` under `environment` in `compose.yaml`, deploy again, and type `SALES_DB_URL` in the form.

Use a database user that can only read. Back up the `data` volume: it also holds the key that encrypts the saved passwords.

## Links

- [Installation guide](https://github.com/XJOC/mijhar/blob/main/docs/deploy/install.md)
- [Demo in the browser](https://mijascope.pages.dev/demo/), no account needed
- [Source code](https://github.com/XJOC/mijhar), MIT licence
