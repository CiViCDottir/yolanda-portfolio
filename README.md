# Yolanda Burger | Virtual CV
 
A personal CV website for Yolanda Burger, a registered nurse turned clinical risk analyst with 25+ years in managed healthcare.
 
**Live site:** https://civicdottir.github.io/yolanda-portfolio/
 
## About this project
 
This is a static website built with plain HTML, CSS and a little JavaScript. There is no framework and no build step. It is hosted free on GitHub Pages and redeploys automatically whenever changes are pushed to the `main` branch.
 
The design is clean and clinical, with a navy background, lighter-blue cards and a teal accent.
 
## Sections
 
1. **Hero:** name, title, headline stats and portrait
2. **About:** a short first-person summary
3. **Major Achievements:** eight highlight cards
4. **Experience:** a click-to-expand career timeline, 1998 to present
5. **Skills**
6. **Qualifications and Training**
7. **Get in Touch:** email, LinkedIn and references
 
A sticky navigation bar at the top jumps to each section.
 
## Project structure
 
```
yolanda-portfolio/
├── index.html     # All page content
├── style.css      # All styling
├── script.js      # Reserved for future interactivity
├── images/
│   └── yolanda.jpg   # Portrait used in the hero section
└── README.md
```
 
## Running it locally
 
1. Clone the repository:
   ```
   git clone https://github.com/CiViCDottir/yolanda-portfolio.git
   ```
2. Open the folder in [VS Code](https://code.visualstudio.com/).
3. Install the **Live Server** extension (by Ritwick Dey).
4. Right-click `index.html` and choose **Open with Live Server**.
 
The page refreshes automatically each time you save.
 
## Updating the content
 
All text lives in `index.html`.
 
| To change... | Edit... |
|---|---|
| Headline stats | The `<ul class="stats">` list inside `<header class="hero">` |
| About text | The paragraph inside `<section id="about">` |
| An achievement | An `<article class="card">` inside `<section id="achievements">` |
| A job or duties | A `<details class="job">` block inside `<section id="experience">` |
| Skills | The `<div class="skill">` blocks inside `<section id="skills">` |
| Email or LinkedIn | The two links inside `<section id="contact">` |
| Portrait | Replace `images/yolanda.jpg` with a new photo of the same name |
 
To add a new role, copy an existing `<details class="job">` block, paste it above the role that came before it, and edit the text.
 
## Changing the look
 
The colour palette is defined once, at the top of `style.css`:
 
```css
:root {
  --navy: #0B2545;
  --navy-light: #15335F;
  --teal: #13A89E;
  --ink: #1B2A3A;
  --bg: #F6F9FB;
  --white: #FFFFFF;
}
```
 
Change a value there and it updates across the whole site. To try a different accent colour, change `--teal`.
 
## Publishing changes
 
Every change goes live by committing and pushing:
 
```
git add .
git commit -m "Describe what you changed"
git push
```
 
GitHub Pages rebuilds the site within a minute or two. If the page doesn't seem to update, do a hard refresh with `Ctrl+F5`.
 
### GitHub Pages settings
 
- **Source:** Deploy from a branch
- **Branch:** `main`, folder `/ (root)`
- **Custom domain:** none
 
## Privacy note
 
This is a public site. Personal phone numbers for referees are deliberately not published. References are listed by name and title, with details available on request.
 
## Credits
 
Content from Yolanda Burger's CV. Built step by step in VS Code with help from Claude.
 
