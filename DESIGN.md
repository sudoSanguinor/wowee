# Wowee design principles

Wowee should help kids think, then let them go. It holds attention with good content, never with
tricks, and every kid should be able to tune a page so it works for them. These rules apply to every
world, including new ones. The checklist at the end is what a new world has to pass.

## Where these principles come from

Wowee is built around the four pillars in this recommendation:

> "To achieve this, digital technologies must be rooted in sound pedagogical principles and capable
> of strengthening critical thinking. It is recommended that they incorporate these four pillars in
> their design: active or minds-on learning, engaging content that encourages children to learn and
> play for longer periods, meaningful experiences that bridge the gap between the content and
> children's existing knowledge and finally, social interaction, to enable children to interact and
> socialize with others through the platform" (Adeyemi, 2025).

The pillars come from Hirsh-Pasek et al. (2015), who add that apps teach best when they guide
exploration toward a clear goal, and that noise, movement and side games unrelated to that goal pull
children off task.

## 1. Minds-on, not just taps on

- Ask kids to guess, compare or explain, not only to read and tap.
- **Guess first.** Every article's "How big?", "How far?" or "How long ago?" answer stays hidden until
  the kid makes a guess and taps "Check my guess" (added by `shared/learn.js`).
- **A second try.** A wrong quiz answer gets "Not quite, try one more time" before the answer is shown.
  Quiz feedback links back to the page that explains it.
- Praise thinking (a good guess, an explanation), never speed or the number of taps.

## 2. Engaging because it's interesting

- Real photos, real sounds, "say it" pronunciations and surprising facts do the work.
- Art supports the fact on the page. Decoration that doesn't teach stays out of the reading area;
  kindergartners in a busy, decorated room spent more time off task and learned less (Fisher et al., 2014).

## 3. Meaningful

- Tie new facts to what kids know: their body, their home, other worlds in Wowee.
- Size and time comparisons use familiar things ("as heavy as two or three grown-ups").

## 4. Social, safely

- The social pillar happens off the screen: with a parent, sibling, friend or class.
- Give kids things to say to someone. Every article ends with a **Talk about it** question ("What does
  this remind you of? How is it the same, and how is it different?"), and every section ends with a
  wrap-up ("Tell someone one thing you found here"). Grown-ups get a short note with ideas for reading
  together (Takeuchi & Stevens, 2011).
- **No accounts, chat, sharing or data collection.** Wowee collects nothing, and that is its strongest
  safety feature. Anything that would collect data from a child brings in COPPA, which requires
  separate parental consent before sharing a child's data and a written retention policy
  (Latham & Watkins, 2025). The tradeoff: kids can't share with friends far away inside Wowee.

## 5. Protect attention

About 80% of apps used by 3 to 5 year olds in one study used at least one manipulative design
feature, most often lures to keep playing (Radesky et al., 2022). Wowee uses none of them.

**Never:**

- Streaks, daily rewards, or "come back tomorrow" pressure
- Timers, countdowns or speed scores
- Infinite scroll, or autoplay that moves on to the next thing by itself
- Random or surprise rewards (mystery prizes, spin wheels)
- Characters that guilt kids for leaving
- Notifications, ads, purchases, accounts, leaderboards

**Always:**

- **An end.** Each world is a finite set of pages. Each section ends with a calm wrap-up that suggests
  telling someone or taking a break (added automatically by `shared/calm.js`).
- **The kid starts every sound and movement**, and can stop it. Motion that runs longer than 5 seconds
  needs a way to pause it (WCAG 2.2.2).
- **Progress is a map, not a score.** "12 of 30 discovered" shows what is left to explore; it never
  rewards finishing for its own sake.

## 6. Accessible to every kid

Offer more than one way in, and let each kid tune the page (CAST, 2024; Seeman-Horwitz et al., 2021).

| Who | What Wowee does |
| --- | --- |
| Dyslexia | Atkinson Hyperlegible text, read-aloud with highlighting, "Roomy" spacing option. Extra letter spacing helps dyslexic readers (Zorzi et al., 2012); special dyslexia fonts don't reliably help (Wery & Diliberto, 2017; Azzarello et al., 2026). |
| ADHD | One clear goal per section, short chunks, motion off option, a visible place to stop. |
| Autism | The same layout in every world, literal language, no surprise sounds, one switch to silence everything. |
| Low vision | Text size option, 18px body text, strong contrast, visible focus outlines (WCAG 1.4.3, 1.4.4, 2.4.7). |
| Motor | Big tap targets (at least 24 by 24 px, aim for 44), everything works by keyboard, nothing is timed or drag-only (WCAG 2.1.1, 2.5.8). |

Captions, labels and notes that the worlds set at 12 to 14px are raised to 16px by `shared/calm.css`.

### The "Calm and comfy" panel

Every world gets a **Calm and comfy** button next to its sound button. It is added by
`scripts/build.mjs` from `shared/calm.js` and `shared/calm.css`, so the world pages in `worlds/`
stay byte-for-byte copies of their artifacts. It offers:

- **Moving pictures:** on or off. Off by default when the device asks for reduced motion.
- **Sounds:** on or off, remembered across all worlds.
- **Text size:** normal, big, bigger.
- **Spacing:** normal or roomy (WCAG 1.4.12 values: letter spacing 0.12em, word spacing 0.16em,
  line height 1.8).

Choices are saved only on the device (`localStorage` keys starting with `wowee-`).

## Checklist for a new world

A new world (for example Physical Science) is ready when:

- [ ] Sections are `<section>` elements inside `<main>`, each with an `<h2>` title and `.card` buttons,
      so the wrap-ups and progress work.
- [ ] The sound toggle is a button with `id="sndbtn"` and `aria-pressed`, so the panel can control it.
- [ ] Ambient sound is off until the kid turns it on.
- [ ] Animations honor `prefers-reduced-motion` and stop when the panel's motion switch is off.
- [ ] No streaks, timers, autoplay chains, surprise rewards, accounts or data collection.
- [ ] Each article has at least one minds-on moment (a guess, a comparison, or a why question).
      Articles use the `#sheet .body` layout with a `.size` box (`<b>How big?</b><span>answer</span>`)
      and a `.next` box, and the quiz is `const QS=[[question, options, rightIndex, link], …]` in a
      `#quiz` box with `.q`, `.opt[data-o]` and `.fb`, so the shared guess, talk and second-try
      moments work.
- [ ] Body text is at least 18px; nothing a kid needs to read is under 16px.
- [ ] Every control works by keyboard and has a visible focus outline; tap targets are at least 44px.
- [ ] Every image has alt text; every photo and sound is credited (`npm run verify`).
- [ ] Hard topics have a note for grown-ups.

## References

Adeyemi, V. (2025). The impact of digital technology on a child's cognitive and social development:
Implications for education. *Premier Journal of Psychology, 2*, Article 100006.
https://doi.org/10.70389/PJP.100006

Azzarello, C., Paek, S. H., Hodge, C., Jameson, M., & Lewis, J. (2026). Does font improve reading in
dyslexic children? Meta-analysis of dyslexia-friendly fonts and dyslexic children's reading
performance. *Annals of Dyslexia*. https://doi.org/10.1007/s11881-026-00389-8

CAST. (2024). *Universal Design for Learning Guidelines version 3.0*. https://udlguidelines.cast.org

Fisher, A. V., Godwin, K. E., & Seltman, H. (2014). Visual environment, attention allocation, and
learning in young children: When too much of a good thing may be bad. *Psychological Science, 25*(7).
https://doi.org/10.1177/0956797614533801

Hirsh-Pasek, K., Zosh, J. M., Golinkoff, R. M., Gray, J. H., Robb, M. B., & Kaufman, J. (2015).
Putting education in "educational" apps: Lessons from the science of learning. *Psychological Science
in the Public Interest, 16*(1), 3–34. https://doi.org/10.1177/1529100615569721

Latham & Watkins. (2025, May). *FTC publishes updates to COPPA rule*.
https://www.lw.com/en/insights/2025/05/ftc-publishes-updates-to-coppa-rule

Radesky, J., Hiniker, A., McLaren, C., Akgun, E., Schaller, A., Weeks, H. M., Campbell, S., &
Gearhardt, A. N. (2022). Prevalence and characteristics of manipulative design in mobile
applications used by children. *JAMA Network Open, 5*(6), Article e2217641.
https://doi.org/10.1001/jamanetworkopen.2022.17641

Seeman-Horwitz, L., Bradley Montgomery, R., Lee, S., & Ran, R. (2021). *Making content usable for
people with cognitive and learning disabilities* (W3C Working Group Note). World Wide Web Consortium.
https://www.w3.org/TR/coga-usable/

Takeuchi, L., & Stevens, R. (2011). *The new coviewing: Designing for learning through joint media
engagement*. The Joan Ganz Cooney Center at Sesame Workshop.
https://joanganzcooneycenter.org/wp-content/uploads/2011/12/jgc_coviewing_desktop.pdf

W3C. (2024). *Web Content Accessibility Guidelines (WCAG) 2.2* (W3C Recommendation, December 12,
2024). https://www.w3.org/TR/WCAG22/

Wery, J. J., & Diliberto, J. A. (2017). The effect of a specialized dyslexia font, OpenDyslexic, on
reading rate and accuracy. *Annals of Dyslexia, 67*(2), 114–127.
https://doi.org/10.1007/s11881-016-0127-1

Zorzi, M., Barbiero, C., Facoetti, A., Lonciari, I., Carrozzi, M., Montico, M., Bravar, L., George, F.,
Pech-Georgel, C., & Ziegler, J. C. (2012). Extra-large letter spacing improves reading in dyslexia.
*Proceedings of the National Academy of Sciences, 109*(28), 11455–11459.
https://doi.org/10.1073/pnas.1205566109
