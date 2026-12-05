# Termalin Connector

Termalin Connector is the outbound-only agent of Termalin, an SSH client for Windows, macOS, Linux, iOS and Android. It dials out to Termalin and reaches this machine and the servers, internal sites and desktops on its network, with no inbound port open.

What opens in Termalin through it:

- Terminal, commands, files over SFTP, metrics and backups for the SSH server set as `TERMALIN_TARGET` (by default this machine), signed in with Termalin's short-lived certificates.
- Internal sites: the web apps on this machine and on its network. The Connector connects to the site's own host:port directly, with no SSH server needed.
- Remote desktops: RDP and VNC desktops on the network, with no SSH server needed.

The Connector is a hosted feature, so it needs a Termalin account on Pro or the 14-day trial. The image is free to pull. The Connector is closed source. The image is built in the public repository [termalinapp/termalin](https://github.com/termalinapp/termalin) from the signed release binaries.

## Deployment

1. Get an enrolment token in the Termalin cabinet at <https://termal.in/account> (Servers > Add a server > type Connector > Get install command). The token is the last part of the install link shown there, after `https://termal.in/i/`.
2. Copy `.env.example` to `.env` (or enter its values in Arcane), put the token into `TERMALIN_TOKEN` and deploy `compose.yaml`. With no token the container says so and exits. With `restart: unless-stopped` Docker keeps retrying until a token is set.
3. On the first start the Connector enrols and prints a sign-in line in its log. Put that line into `~/.ssh/authorized_keys` of the login user on this machine (one line, file mode 600), and turn SSH on if it is off. Without it, terminals and commands are refused. Internal sites and desktops don't need it.

This service has no published web port: the Connector listens on nothing, it only dials out. Inside the container 127.0.0.1 is the container itself. This machine is `host.docker.internal`, or its LAN address.

The image is about 5 MB: the static Connector, CA certificates and nothing else (no shell, no package manager, no SSH server). It runs as uid 10001 with all capabilities dropped and keeps its enrolment in `${BASE_PATH}/data`. A one-shot busybox container with no network hands the data folder to that uid first, because Docker creates it as root. Dial targets must be on the private network. The Connector is not a relay to the internet, and cloud metadata addresses are always refused.

The token, `TERMALIN_TARGET`, `TERMALIN_USER` and `TERMALIN_NAME` are used only on the first start. To enrol again, delete `${BASE_PATH}/data` and start with a new token.

## Upstream documentation

- [Run the Termalin Connector in Docker](https://termal.in/connector-docker/)
- [Docker Hub](https://hub.docker.com/r/termalin/termalin-connector)
- [Support](https://termal.in/support/)
