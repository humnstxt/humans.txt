# Contributing

Thanks for helping more websites credit their people!

## Good contributions

- **A new framework or server.** Add a folder in `examples/` with a working file, and a `<details>` section in the README's setup list. Serve `/humans.txt` as `text/plain; charset=utf-8`.
- **Better samples**, or a sample for a common case that's missing (a school, a nonprofit, a newsroom…).
- **Corrections.** If something doesn't match [humanstxt.org](https://humanstxt.org) or a framework's current docs, fix it and link the source.
- **Translations** of the README.

## Rules for samples and examples

- Use made-up people and the reserved domains `example.com` and `*.example`. Never list real people without their consent.
- Write emails as `name [at] example.com`.
- Keep the humanstxt.org layout: `/* SECTION */` headings, `Label: value` lines, `Last update: YYYY/MM/DD` in `/* SITE */`.
- Test examples in a real project before submitting.

## Checking the samples

```sh
node scripts/samples.mjs
```

This checks every file in `samples/`: UTF-8 without a byte order mark, LF line endings, section headings, a valid `Last update`, no plain email addresses and no links to real sites. CI runs it on every push.
