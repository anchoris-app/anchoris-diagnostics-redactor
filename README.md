# Anchoris Diagnostics Redactor

See what a support log would reveal before you share it. This local tool masks common credential fields and home-directory prefixes, then prints a copy you can review. It reads a file you choose or standard input. It makes no network requests and leaves the original file alone.

## Why Anchoris publishes this

As more of our work and everyday lives move through cloud services, people deserve a private space they can control. Reporting a problem should be a choice you understand. This standalone tool grows out of the diagnostic redaction rules in Anchoris and lets anyone inspect them, try a synthetic example, or suggest a case the rules miss. The Mac app’s support workflow is maintained separately.

[Read why I built Anchoris](https://anchoris.app/about?utm_source=github&utm_medium=referral&utm_campaign=diagnostics#why-i-built-anchoris) · [Explore the Mac workspace](https://anchoris.app/product?utm_source=github&utm_medium=referral&utm_campaign=diagnostics) · [Anchoris on GitHub](https://github.com/anchoris-app)

## Try the example

Use Node.js 22 or newer. There are no dependencies to install. From the repository root:

```sh
node cli.mjs examples/sample.log
node --test
```

Compare the [invented input](examples/sample.log) with the [expected output](examples/expected.log). The user directory becomes `~`, the access credential becomes `[redacted]`, and the attempt count stays readable. **The filename and project description are still visible.** Read the output before deciding what to share. To process standard input, use `node cli.mjs -`.

## What the rules cover

- Common credential fields in JSON objects, including nested objects and arrays, and in JSON lines. Examples include password, token, API key, authorization and cookie fields.
- Recognized credential labels in plain text. For these lines the tool masks the rest of the line, since a header or password may contain spaces. Bearer and JWT-like tokens can also be recognized without a field label.
- The current user’s home prefix and conventional macOS, Linux and Windows user-directory prefixes. If a home directory cannot be determined, the conventional forms still work. Other custom paths may remain visible.

Names, emails, filenames, unrecognized secrets, free-form descriptions and identifying details can remain. This is a text and JSON tool. Images, archives and binary files are outside its scope.

## Contribute a case

Use a tiny invented input, show the expected output and explain what detail should stay useful to a support engineer. Please keep real support logs and credentials off public issues. [Contribution guide](CONTRIBUTING.md)

## License

Source available under [PolyForm Noncommercial 1.0.0](LICENSE.md). Commercial reuse outside its permitted purposes requires separate written permission. Contact [sayhi@anchoris.app](mailto:sayhi@anchoris.app).

## Versions and releases

The standalone public source release is **v0.1.0**. See [Release v0.1.0](https://github.com/anchoris-app/anchoris-diagnostics-redactor/releases/tag/v0.1.0) and [CHANGELOG.md](CHANGELOG.md). This version is independent of the Anchoris desktop app.

## Verify, report and build

[Privacy and security](https://anchoris.app/security) · [Developer Preview](https://anchoris.app/developers) · [Private security reports](SECURITY.md) · [Trademark guidance](TRADEMARKS.md). The repository license remains unchanged.
