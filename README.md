# My Country Explorer

A small website that I coded by hand. It shows six countries (a few key facts and a photo for each) and explains step by step how to plan a first trip abroad.

- **Purpose:** to give a quick and simple overview of a few countries before planning a trip, or just to learn something new.
- **Who it is for:** beginner travellers, students, and other web-development beginners who want to see how a small multi-page site is built.
- **Author:** N. A. (Najaf Aliyev)
- **Course:** Practical Work I: hand-coded multi-page website (PW1, 2026)

## Files and pages

```
pw1-aliyev/
|-- index.html                    Home: purpose, audience, what the site contains
|-- pages/
|   |-- countries.html            Key facts table and a photo gallery (6 images)
|   |-- trip-planning.html        Planning steps and a packing list
|   `-- process.html              About, sitemap, how I built it, report download, feedback form
|-- css/
|   `-- styles.css                The one stylesheet used by every page
|-- images/                       Gallery photos (japan, italy, brazil, egypt, canada, australia .jpg)
|-- documents/
|   `-- development-report.pdf    Development report (can be downloaded from the Process page)
`-- README.md
```

The brief suggests `html-basics.html` and `css-basics.html`, but it also says we can pick another educational topic if we explain it. My topic is geography and trip planning, so I made a **Countries** page and a **Trip planning** page instead. My HTML and CSS decisions are explained on the Process page and in the development report.

### How to open the site

1. Unzip the folder anywhere.
2. Open `index.html` in a browser (double-click it or drag it into the browser).
3. Use the menu to go between pages. All links are relative, so you don't need a server.

## Main decisions

**HTML**
- Every page has a `header`, `nav` (with `aria-label`), `main` and `footer`. Each page has only one `h1`, and the `h2` headings go in order.
- The current page in the menu has `aria-current="page"`.
- The country facts are in a real table with a `caption`, `thead`/`tbody`, `th scope="col"` for the columns and `th scope="row"` for the country names.
- Each photo is a `figure` with a `figcaption` that says who took the photo and the licence.
- The planning steps are an ordered list because the order matters. The packing list and the sitemap are normal lists.
- In the form every field has a `label`. I used `fieldset` and `legend` for the form and for the radio buttons, and the required fields say "(required)".

**CSS**
- I put colours, spacing and border radius in variables in `:root`.
- `box-sizing: border-box` is set on `html` and all other elements inherit it.
- The menu uses Flexbox. The `.gallery` class uses Grid with equal columns. The photos have `aspect-ratio: 4 / 3` and `object-fit: cover`, so they all have the same shape.
- The page width is limited with `max-width: 960px` on `body`.

**Responsive design**
- I started with the mobile version and then added two `min-width` media queries.
- **From 600px:** the menu goes from stacked links to one row, the gallery gets two columns and the table scroll hint is hidden.
- **From 900px:** the gallery gets three columns and the table cells get more padding.
- On small screens the table scrolls inside its own `.table-wrap` box (`overflow-x: auto`), so the whole page never scrolls sideways. Images are never wider than their container.

**Accessibility**
- Links, buttons, form fields and the table box have a visible 3px focus outline (`:focus-visible`).
- The table box can be reached with the keyboard (`tabindex="0"`) and its name comes from the table caption.
- Every photo has a descriptive alt text.
- Colour is never the only signal: the current page in the menu is bold and filled, and required fields say "(required)".
- Menu links and buttons are at least 44px tall. Text contrast is at least 4.5:1.

## Testing and validation (16 October 2026)

| Check | Result |
|---|---|
| W3C Markup Validator, all 4 pages | 0 errors, 0 warnings |
| W3C CSS Validator (CSS level 3 + SVG) | Valid, 0 errors. I looked at the warnings: 11 "redefinition" notes come from the media queries overriding the base values on purpose, and 8 are reminders to check text/background colours, which I checked for contrast |
| Browsers | Microsoft Edge 155 and Google Chrome 155 on Windows 11 |
| Widths | 360, 768 and 1280px, plus 640px (1280px at 200% zoom): no horizontal scrolling, all images load |
| Keyboard | I can reach every link, the table box, all form fields and the button with Tab, in the same order as in the code, and the focus outline is visible |
| Links | Menu, mailto, PDF download and licence links all work |

**Known limitations**
- The feedback form is only a demo. It does not send or save anything (the brief says so).
- The contact link uses my personal email. A school email would be better.
- I only tested in Chromium browsers (Edge and Chrome), not in Firefox or Safari.
- On phones the table is scrolled sideways instead of being changed into another layout.

## Media sources and licences

All photos are from Wikimedia Commons. I resized them to 960px wide for this site.

| File | Original on Wikimedia Commons | Author | Licence |
|---|---|---|---|
| `images/japan.jpg` | [Castle in Inuyama.JPG](https://commons.wikimedia.org/wiki/File:Castle_in_Inuyama.JPG) | ThorstenS | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/italy.jpg` | [Colosseum in Rome, Italy - April 2007.jpg](https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome,_Italy_-_April_2007.jpg) | Diliff | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) |
| `images/brazil.jpg` | [Christ on Corcovado mountain.JPG](https://commons.wikimedia.org/wiki/File:Christ_on_Corcovado_mountain.JPG) | Artyominc | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `images/egypt.jpg` | [All Gizah Pyramids.jpg](https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg) | Ricardo Liberato | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `images/canada.jpg` | [Moraine Lake 17092005.jpg](https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg) | Gorgo | Public domain |
| `images/australia.jpg` | [Sydney Opera House - Dec 2008.jpg](https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_-_Dec_2008.jpg) | Diliff | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

References: [MDN Web Docs](https://developer.mozilla.org/), [W3C Markup Validation Service](https://validator.w3.org/), [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/).

## AI declaration

I used Claude (an AI assistant by Anthropic) for ideas and for checking my grammar.
