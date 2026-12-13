# Character Portfolio

My portfolio, where I get knocked out of my chair and fall through the whole page.

**[See it live](https://ravi-paribrajak.github.io/Character_Portfolio/)**

Open source, plain HTML, CSS and JavaScript, no build step. Fork it and make it yours.

It opens on a morning sky with my name in giant letters and me sitting in front of it, coffee in one hand and a yo-yo in the other. Scroll, and I leave the chair. I tumble past the About section, the projects and the timeline while the sky goes from morning to golden hour to night, and I land on my feet next to the contact link. The coffee survives. So does the yo-yo.

![The hero: a character sitting on an office chair in front of the word RAVI](docs/hero.jpg)

| | |
| --- | --- |
| ![About section with the character falling past](docs/about.jpg) | ![Project cards pinned up like photos](docs/work.jpg) |
| ![Experience timeline with a paper plane on a dotted path](docs/experience.jpg) | ![Night sky contact section with the character landed](docs/contact.jpg) |

## What's in it

- **An opening sequence.** Behind film bars, an altitude readout climbs to 3,800 m while cloud rushes past. The name slams in one letter at a time, then I drop out of the sky into the chair and the letters jump from the impact. Scroll at any point to skip it.

- **An anime-style character that is animated, not a set of pictures.** He's drawn in SVG as jointed parts and posed in code, so his arms and legs flail in the wind, his hair stands on end, his eyes follow your cursor while he's seated, and he bends his knees when he lands.
- **A yo-yo on a real string.** It's simulated, so it drops and sleeps while he sits, trails overhead during the fall, and swings away if you nudge it with your cursor.
- **A sky that keeps time with the fall.** Morning, day, golden hour, then night with stars and a moon.
- **Clouds made in code.** Every cloud is generated from noise when the page loads. There are no cloud images.
- **An altimeter.** It counts down from 3,800 m to 0 as you scroll.
- **Letters you can push.** The name leans away from your cursor and drifts apart as you scroll past it.
- **A flight path.** A paper plane follows a dotted route through the timeline and lights up each stop as it passes.
- **A tiny game in the footer.** A pixel version of me jumps over code brackets. Press space or tap. Your best score is saved in your browser.
- **Works on phones**, and calms down if your device asks for reduced motion.

## Run it

There is nothing to install and no build step.

```bash
git clone https://github.com/Ravi-paribrajak/Character_Portfolio.git
```

Then open the folder and double-click `index.html`. If you prefer a local server, run this inside the folder:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Make it yours

Every word on the page lives in [`js/content.js`](js/content.js): the name, the About text, projects, timeline, links and the character's colours. Change it, save, refresh.

- **Projects:** each one has a title, a one-line description, a link and a 4:3 picture in `assets/work/`.
- **Contact:** leave `email` empty and the big link uses `primary` instead. Add an email and it becomes your address with a copy button.
- **The character:** change `skin`, `hair`, `eyes`, `hoodie`, `pants` and `shoes` to look more like you.

## How it's built

Plain HTML, CSS and JavaScript. No framework, no libraries, no bundler.

| File | What it does |
| --- | --- |
| `index.html` | The page skeleton |
| `css/style.css` | Layout, type and the CSS-only animations |
| `js/content.js` | All the text, links and colours |
| `js/main.js` | The character rig, the yo-yo, scroll choreography, clouds, flight path and the game |
| `assets/work/` | Project screenshots |

A few details, if you're reading the code:

- The character has five poses (sit, fall, brace, squat, cheer). Each joint is a small spring that chases the current pose, which is why the motion overshoots and settles instead of snapping.
- His route down the page is a smooth curve through a handful of waypoints. At the top he is glued to the chair and at the bottom to the ground, and the code blends between those and the free fall.
- The yo-yo is a weight on a string of changing length. It's simulated in screen space and then drawn back into the character's rotating body, so it hangs with gravity when he's upright and streams upward when he's falling.
- The sky is four fixed gradients that cross-fade with scroll position.
- Fonts are Archivo and JetBrains Mono, loaded from Google Fonts.

## Credits

The idea of a character falling through a portfolio came from a reel I saw online. The character, artwork, copy and code here are my own, made from scratch.

## Licence

The code is open source under the [MIT licence](LICENSE): use it, change it, ship your own portfolio with it.

The parts that are about me are not included in that. Please swap out my name, the text in `js/content.js` and the screenshots in `assets/work/` for your own. If you keep the character, change his colours so he looks like you.

Built by Ravi Paribrajak. More builds on [YouTube](https://www.youtube.com/@Ravi_Paribrajak), [Instagram](https://www.instagram.com/ravi_paribrajakk/) and [GitHub](https://github.com/Ravi-paribrajak).
