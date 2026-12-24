# Memento

[Memento](https://github.com/serameza/memento) is a note-taking app with tabs, a page with all your tasks, a journal, flashcards and web publishing. It finds a note by its meaning and answers questions from your notes. AI is optional.

## Deployment

1. Change `APP_PORT` if port 3000 is already in use.
2. Deploy the stack and open `http://<your-server>:3000`.
3. Create your account. **The first account created is the administrator.**

There is no password to fill in: the first start writes random ones in the `secrets` volume and keeps them. Back up this volume with `database` and `uploads`, because the keys you save in Memento are encrypted with it.

Set `MEMENTO_URL` (for example `https://notes.example.com`) if you use a domain name, and before you turn on e-mails: the links in e-mails use this address only, never the one sent by the visitor.

## AI and MCP

- Choose the AI provider in _Admin > Settings_: Ollama on your own machine, or an online provider with your own key.
- Claude, Cursor and other MCP clients can work with your notes at `http://<your-server>:3000/mcp`, with a key created in _Settings > AI tools (MCP)_.

## Links

- [Installation guide](https://github.com/serameza/memento#readme)
- [Online demo](https://demo.memento-note.com), no account needed
- Licence: [Sustainable Use License](https://github.com/serameza/memento/blob/main/LICENSE), the same as n8n
