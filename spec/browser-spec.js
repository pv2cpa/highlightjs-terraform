const fs = require("fs");
const path = require("path");
const vm = require("vm");
const hljs = require("highlight.js/lib/highlight");
const registerTerraform = require("../terraform");

describe("Terraform browser build", () => {
  it("registers the same grammar as the CommonJS entry without leaking globals", () => {
    const browser = {
      hljs: {
        registerLanguage: jasmine.createSpy("registerLanguage")
      }
    };
    vm.runInNewContext(
      fs.readFileSync(path.resolve(__dirname, "../dist/terraform.js"), "utf8"),
      browser
    );

    expect(browser.hljs.registerLanguage.calls.count()).toBe(1);
    const [name, definer] = browser.hljs.registerLanguage.calls.mostRecent().args;
    expect(name).toBe("terraform");
    expect(Object.keys(browser)).toEqual(["hljs"]);

    const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
    registerTerraform(hljs);
    const expected = hljs.highlight("terraform", input);
    hljs.registerLanguage(name, definer);
    const actual = hljs.highlight("terraform", input);
    expect(actual.value).toBe(expected.value);
    expect(actual.relevance).toBe(expected.relevance);
  });
});
