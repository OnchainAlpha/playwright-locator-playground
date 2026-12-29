# Playwright locator playground for roles and accessible names

**[Try the live demo →](https://onchainalpha.github.io/playwright-locator-playground/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Highlight controls in a fictional editor by role and accessible name. Compare partial and exact names and see when the locator identifies just one control.

![Three Save buttons are highlighted in the editor while the Save automatically checkbox is excluded.](preview.png)

## Try it in your browser

Start with the button role and the name **Save**. Three labels include that word. Choose **Exact name** to highlight only the button labeled Save. Change the text to lowercase *save* while exact matching is enabled and no button matches.

Choose **Find a checkbox** to isolate Save automatically. Clear the query to search by role alone. The visible locator is scoped to the editor so the controls used to configure the search remain outside it.

The model uses known accessible names for these five controls. It does not derive arbitrary accessibility trees. The example below checks locator counts without invoking any action.

This offline simulation uses a fixed list of named controls inside the editor. It models simple text matching only. It never queries another page or runs Playwright. The snippet is text for review.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { locate, controls } = require("./model.js");
console.log(controls.length, locate("button", "Save", true)[0].id); // 5 save
```

[Download the demo](https://github.com/OnchainAlpha/playwright-locator-playground/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The demo and model tests run offline with no package installation.

## Playwright Test example

This optional example uses the local demo as its fixture. In an existing Playwright Test project, save it as `demo.spec.mjs` beside `index.html`. See the [Playwright documentation](https://playwright.dev/docs/api/class-locator#locator-get-by-role) for the API behind this exercise.

```js
import { test, expect } from "@playwright/test";

test("playwright-locator-playground", async ({ page }) => {
  await page.goto(new URL("./index.html", import.meta.url).href);
  const editor = page.getByTestId("editor");
  await expect(editor.getByRole("button", { name: "Save" })).toHaveCount(3);
  await expect(editor.getByRole("button", { name: "Save", exact: true })).toHaveCount(1);
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20playwright-locator-playground) to request access. Mention `playwright-locator-playground` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
