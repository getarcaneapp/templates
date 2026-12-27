# Olivares AI

Olivares AI installs coding tools such as Claude Code, Codex and OpenCode on your server and runs them in sessions
you open from a browser. A session keeps running after you close the page. Each tool uses your own account or your
own provider key.

This is the Community edition, free software under AGPL-3.0. The template is published by Olivares AI, its maker.

## Deployment

1. Deploy the template. In `.env`, set `OLIVARES_PUBLIC_URL` to the address you will open in your browser.
2. Each session runs in its own sandbox, which needs a seccomp profile that Docker's default does not give.
   Docker Compose reads that file where Arcane runs it, so the file has to sit in the project folder next to
   `compose.yaml`. Before the first start, open the project's files in Arcane and create
   `olivares-sessions.json` with the contents of
   https://raw.githubusercontent.com/olivaresai/olivares/1.0.5/deploy/seccomp/olivares-sessions.json.
   Or, on the Arcane host (replace the path with your projects folder):

   ```bash
   cd /path/to/arcane/projects/olivares-ai
   curl -fsSLo olivares-sessions.json https://raw.githubusercontent.com/olivaresai/olivares/1.0.5/deploy/seccomp/olivares-sessions.json
   echo "4a5b5fc5cb8f4d26b2bc487312069b70cc854b36ff93a3ab0ad54a1fcc294021  olivares-sessions.json" | sha256sum -c -
   ```

   The last line must print `olivares-sessions.json: OK`.

3. On Debian 13 and on Ubuntu 24.04 or later, Docker's own AppArmor profile stops sessions from starting
   (with Docker 29.5 or later, only from the second person on). Load ours on the host and set
   `OLIVARES_APPARMOR_PROFILE=olivares-sessions` in `.env`:

   ```bash
   docker run --rm --entrypoint cat ghcr.io/olivaresai/olivares:latest /usr/share/olivares/olivares-sessions.conf | sudo tee /etc/apparmor.d/olivares-sessions > /dev/null
   sudo apparmor_parser -r /etc/apparmor.d/olivares-sessions
   ```

4. Start the project. The first page asks for a setup token, which works once. Get it in the shell of the
   `olivares` container:

   ```bash
   olivares first-boot --new-token
   ```

The server makes its own certificate, so the browser warns you on the first visit. The page `/trust` explains how
to install it.

Sessions need a Linux host with Landlock (kernel 5.13 or later, and enabled). Everything is kept in the `data`
volume: back it up before an update.
