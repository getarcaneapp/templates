# BrowserBox

BrowserBox runs a web browser on your server and streams it to yours. This template runs the official
image, pinned by digest (21.1.11).

**BrowserBox is commercial software and will not start without a licence key.** Get a paid key or a
7-day evaluation at https://browserbox.io/go/arcane?to=evaluate. The template is published by DOSAYGO,
the maker of BrowserBox.

## Deployment

1. Deploy the template. In `.env`, set `LICENSE_KEY`, and set `BBX_HOSTNAME` to the host name or IP address
   you will open in your browser. The certs service makes a self-signed certificate for that name on first
   start, so your browser warns once.
2. BrowserBox keeps Chromium's sandbox on and needs a narrow seccomp profile for it. Docker Compose reads
   that file on the machine that creates the container, which for Arcane is inside the Arcane container,
   so the file has to sit in the project folder next to `compose.yaml`. Before the first start, add
   `chrome-seccomp.json` to the project: in Arcane open the project's files and create a file with that
   name, pasting the contents of https://browserbox.io/docker/chrome-seccomp.json. Or, on the Arcane host
   (replace the path with your projects folder):

   ```bash
   cd /path/to/arcane/projects/browserbox
   curl -fsSLo chrome-seccomp.json https://browserbox.io/docker/chrome-seccomp.json
   echo "72b6415cebb9697cef41f6109023be50eb37d3226ae6a97bda057f85239413f8  chrome-seccomp.json" | sha256sum -c -
   ```

   The last line must print `chrome-seccomp.json: OK`. If it does not, the file is not the one this
   template was tested with, so do not start the project with it.

3. Start the project and read the login link from the `browserbox` service logs, or from
   `/home/bbuser` in the `home` volume. Open it in your browser.

Ports 8886 to 8889 bind to `127.0.0.1` by default. Set `BIND_ADDRESS` to expose them, and put a firewall in
front. Needs 4 GB of RAM or more.

Upstream docs: https://browserbox.io/docs
