# Ethiopian Calendar and Cultural Information System

A responsive bilingual (English/Amharic) Ethiopian calendar website built with HTML5, CSS3 and vanilla JavaScript ES modules. It is designed for static hosting on GitHub Pages.

## Flat project structure

All project files are placed directly in the repository root. There are no `css/`, `js/`, `data/`, `assets/` or `tests/` subfolders.

- `index.html` — website entry point.
- `main.css`, `variables.css`, `layout.css`, `components.css`, `calendar.css`, `responsive.css` — stylesheets.
- `app.js` and the other `.js` files — application modules and utilities.
- `holidays.json`, `translations.json` — static data.
- `*-tests.mjs` — automated tests.
- `package.json` — test command.
- `.nojekyll` — GitHub Pages configuration marker.

## Run locally

Because this project uses JavaScript modules and fetches JSON, run it through a local web server. Do not open `index.html` directly using `file://`.

### Python
1. Extract the ZIP.
2. Open a terminal in the extracted folder.
3. Run `python -m http.server 8000`.
4. Visit `http://localhost:8000`.

You can also open the folder in VS Code and use the Live Server extension.

## Publish on GitHub Pages

1. Sign in to GitHub and create a repository, for example `ethiopian-calendar`.
2. Upload the **contents** of this ZIP directly to the repository root. The first level of the repository must show `index.html`, not another enclosing folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. After deployment, GitHub Pages will show the public website URL. It normally follows `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

All files are at root, so keep the CSS, JavaScript and JSON files beside `index.html`. Do not upload only `index.html`.

## Included features

1. Dashboard.
2. Ethiopian Calendar.
3. Date Converter.
4. Holidays.
5. My Events.
6. Ethiopian Time.
7. Settings.

Fasting Calendar and Saints of the Day are excluded from this submission version because approved year-specific church-calendar and Synaxarium data have not been supplied. They can be developed in a future release after source verification.

## Data and limitations

- Personal events and preferences are stored in the current browser's LocalStorage. They do not synchronize between devices.
- The holiday dataset is a starter list and is not a complete official national holiday calendar.
- The Ethiopian date engine has automated tests, but additional comparison with authoritative independent references is recommended.
- Traditional time uses the common six-hour clock convention; local conventions should be reviewed with intended users.
- GitHub Pages hosts the static website. It does not run the Node.js test suite.

## Run automated tests

Install Node.js, open a terminal in the project root, and run:

```bash
npm test
```

The tests cover calendar conversion, cultural data integrity, LocalStorage behavior, broad date round-trip coverage, static system checks, render guards and page content. Automated tests do not replace manual browser testing.

## Final manual checklist

- Open all seven navigation pages.
- Test Ethiopian-to-Gregorian and Gregorian-to-Ethiopian conversion.
- Check month navigation and Pagume leap-year behavior.
- Create, edit, delete and filter personal events.
- Refresh and verify LocalStorage persistence.
- Test English and Amharic, numeral preferences and theme switching.
- Check the mobile layout and keyboard navigation.
- Confirm the site loads from its GitHub Pages URL.
