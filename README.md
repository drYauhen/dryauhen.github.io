# Eugene Goncharov — resume

Online: https://dryauhen.github.io/ · PDF: [Eugene-Goncharov-Resume.pdf](Eugene-Goncharov-Resume.pdf)

One source for both: `index.html` (screen styles for the web page, print styles for the PDF).

After editing `index.html`, rebuild the PDF and commit both:

```sh
npm install
npx playwright install chromium   # first time only
npm run pdf
```
