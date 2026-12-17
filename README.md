![](https://badgen.net/badge/maintainer/needed/red?icon=github&scale=2)

This project is currently in need of a maintainer.  If you're interested please open an issue in the main Highlight.js project.

---

# Highlightjs-Terraform

## Usage

### Browser

Load a Highlight.js theme, the core browser script, and this grammar's
`dist/terraform.js`. The grammar registers itself under `terraform`, `tf`,
and `hcl`; no extra registration call is needed.

```html
<link rel="stylesheet" href="/path/to/styles/default.min.css">
<pre><code class="language-terraform">resource "example" "demo" {}</code></pre>
<script src="/path/to/highlight.min.js"></script>
<script src="/path/to/dist/terraform.js"></script>
<script>hljs.highlightAll();</script>
```

Use the `dist/terraform.js` file from this repository or from an npm package
built from this revision. Older npm releases do not contain that file.

### CommonJS

```js
const hljs = require("highlight.js/lib/core");
const registerTerraform = require("highlightjs-terraform");

registerTerraform(hljs);
console.log(hljs.highlight('resource "example" "demo" {}', {
  language: "terraform"
}).value);
```

## Development

Run `npm run build` after editing `terraform.js` and commit the regenerated
browser script. `npm test` checks that it is up to date; `npm pack` rebuilds
it from the current grammar before packaging.
