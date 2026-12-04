# Adam Sullivan: GIS & Remote Sensing Portfolio

A static website (HTML, CSS and JavaScript) in the same layout as janhaviprof-bot.github.io/Portfolio.github.io, recolored teal. It is based on the free Hyperspace template from HTML5 UP (CCA 3.0 license, see LICENSE.txt).

## What's in the folder

| Path | Contents |
|---|---|
| index.html | Home page: About, Professional Experience (with highlight pop-ups), 17 project cards with filters, Education & Certifications, Contact |
| Projects/<name>/index.html | 14 project detail pages. The three Remote Sensing pages include image galleries from the notebooks. |
| assets/css/main.css | Template styles (recolored) |
| assets/css/adam.css | Styles for the Education section |
| assets/css/project.css | Styles for the project detail pages |
| assets/js/site.js | Experience pop-ups, project filters, click to copy email |
| images/ | Project card images |
| Projects/<name>/images/ | Screenshots of the live ArcGIS apps and plots from the notebooks |

## Preview on your computer

Double-click index.html to open it in a browser.

ArcGIS project cards load their thumbnails straight from ArcGIS Online. If a thumbnail can't load, the card shows a placeholder.

## Publish free on GitHub Pages

1. Create a GitHub account for Adam, then create a new public repository named `<username>.github.io`.
2. Upload everything inside this Website folder, including the hidden `.nojekyll` file, to the root of the repository.
3. In the repository, open Settings, then Pages. Set the source to "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. After a minute or two, the site is live at `https://<username>.github.io/`.
5. Put that URL in the Portfolio link on the resume and on LinkedIn.

## Before publishing

- **Resume download:** Save the finished resume as `assets/Adam_Sullivan_Resume.pdf`. Then in index.html, search for `Adam_Sullivan_Resume` and remove the `<!--` and `-->` around the Download Resume button. Remove all [X] and [ADD DETAILS] placeholders from the resume first.
- **Safety Incidents Map:** The live link is left off for now. Logged-out visitors see an error message ("Unable to add layer Public Safety") because the Survey123 layer isn't shared. Remove that layer from the web map, or share it after hiding the reporter name and email fields. Then add the live link back.
- **Ithaca City Highlights:** The live link is left off for now. The app is public, but its web map isn't shared, so logged-out visitors get sent to a Binghamton University login page. The same problem leaves the app embedded in the StoryMap's "Author's Choice" section blank behind a sign-in prompt. Share the web map publicly, then add the link back.
- **Data Centers and Demographics:** Logged-out visitors get an ArcGIS sign-in prompt and a "Credential banner" because at least one layer isn't public. The percent urban chart also comes up empty. Make the layer public (Adam's own to-do note says the same).
- **Sentinel-1 project:** This card is marked "In progress". Update its text when the project is finished.
- **Google Earth Engine and Remote Sensing notebooks:** These have no live link yet. Once the scripts or notebooks are on GitHub, add a GitHub or Earth Engine "Get Link" button to the card and the detail page.
- **Photo (optional):** The template has no headshot. A photo can be added to the intro section if Adam wants one.
