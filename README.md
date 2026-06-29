# url-query-cleaner-cli

Remove tracking query parameters from URLs in the terminal.

Useful before sharing links in issues, docs, chats, logs, or README examples.

## Quick start

```bash
npx url-query-cleaner-cli "https://example.com/?utm_source=x&id=1&fbclid=abc"
```

```bash
cat urls.txt | npx url-query-cleaner-cli --file - --format markdown
npx url-query-cleaner-cli --file urls.txt --sort --strip-hash
npx url-query-cleaner-cli "https://x.test/?token=abc&id=1" --remove token
```

## Removes by default

`utm_*`, `fbclid`, `gclid`, `dclid`, `msclkid`, `mc_cid`, `mc_eid`, `igshid`, `ref`, `spm`, `yclid`, `_hsenc`, `_hsmi`.

## License

MIT
