--Readme document for Zexi (Tracy) Chen, zexic7@uci.edu--

A reminder on academic integrity, as described in the syllabus.

In general, the course staff expects that you will look at code and examples from many online resources as part of the assignments, particularly to resolve syntax and understand frameworks. We expect that you'll use other libraries you find, and will even require it in some assignments. These practices are often critical to the work of developers today. The best developers are adept at interpreting the examples they see, customizing them to their specific situation, and citing their sources so they can find them later. We expect you to do the same.

While learning from examples is encouraged, attempting to pass an existing project or example from the web as your own is not allowed. If you ever have a question about what is or is not appropriate, feel free to ask the course staff!

Talking to classmates about class material, assignment requirements, etc. is a great way to verify ideas and get feedback. But this distinctly does *not* permit attempting to pass off someone else’s code as your own. Talking over ideas and approaches is allowed, but the work that you produce and submit must be your own.

1. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10 (with +1 bonus requested)
- 1/1 Readme
- 2/2 Basic HTML content
- 1/1 Basic CSS styling
- 1/1 Advanced feature
- 2/2 Responsive layout
- 1/1 Passes validation checks
- 2/2 Embraces spirit of the assignment (+1 bonus requested)

2. What (a) basic features, (b) CSS features, and (c) advanced features did you include in your portfolio?

My website has 4 pages: index.html (Home), research.html, projects.html and contact.html. All pages share one stylesheet (style.css). The filter buttons on the Projects page use a small script (filter.js).

(a) Basic features

I think I have all six things from the list.
- Images with alt text. My profile picture is at the top of the Home page, and there is a bigger picture of an eye and a brain network next to it. The other pages each have a small picture in the banner, and every project card has its own picture too. I wrote a short alt text for each one that just says what is in the picture.
- Headings and paragraphs. Each page has one h1, and then h2 and h3 under it. I was careful not to jump from h1 straight to h3.
- Links to other sites, like UCI, the Martinos Center, my GitHub, my LinkedIn and my YouTube channel.
- Four pages that all share the same menu at the top. The page you are on shows up in dark green, and I also added aria-current="page" to it so a screen reader can tell where you are.
- Semantic tags. I used header, nav, main, aside, section, article, figure and footer, instead of just using div everywhere.
- Icons from Font Awesome, for things like email, GitHub, LinkedIn, the research interest cards and the filter buttons.

(b) CSS features

- I changed padding and margins a lot so the cards and sections have space around them. I did not want the pages to feel crowded.
- I picked my own colors: a soft green, cream and a little bit of peach. I wanted the site to feel calm and fresh. Links and buttons are dark green so they are easy to see.
- I used two Google Fonts: Lora for the headings and Nunito Sans for the normal text. If they do not load, it falls back to Georgia / serif and Helvetica Neue / Arial / sans-serif.

(c) Advanced features

- Layout. The menu stays at the top when you scroll down. The Home page starts with a big intro part, with my photo and a short intro on the left and a picture on the right. The Research page is pretty long, so I added a small sidebar called "On this page". You can click it to jump to Experience, Publications, Talks or Teaching.
- Videos. I put 6 of my YouTube videos on the site. Four of them are robot demos from COGS 112R, and one is my SHEIN project from INF 131. These five are at the bottom of the Projects page. The last one is my UROP video. It is about the same topic as my honors thesis, so I put it right inside the Reflexion Lab card on the Research page. Each video has a title for screen readers, and I added an "Open on YouTube" link under each one in case the video does not load.
- Two tables: Honors & Awards on the Home page and Talks & Posters on the Research page. They have a caption, a header row, scope, and id / headers, so a screen reader can read them properly.
- Nested selectors in my CSS, for example ".card ul", ".timeline > li::before" and ".project-grid .card:hover .project-img".
- Filter buttons on the Projects page. If you click "Neuroscience", for example, only the neuroscience projects stay on the page. The button you clicked turns green, and it also changes aria-pressed, so screen readers know which filter is on.
- A "Selected Research" part on the Home page with three cards. I added this so people can see my main research right away, without clicking to another page.
- Timelines for News and Research Experience. The line on the left and the little dots are made with CSS ::before.
- CSS Grid for the research interests, projects, research cards, skills and videos.
- Some extra accessibility things. There is a "Skip to main content" link, a clear outline when you move around with the keyboard, and the decorative icons are hidden from screen readers. The small animations (the floating picture and the waving hand) also turn off if someone sets "reduce motion" on their computer.

Responsive layout:
I tested it in Chrome DevTools at phone, tablet and laptop sizes. There are two break points in my CSS, at 900px and 640px.
- Desktop (wider than 900px): the intro text and the picture are side by side, the cards are in three columns, and the Research page has the sidebar on the left.
- Tablet (641px to 900px): the picture moves above the intro text, and most cards go down to two columns. I hid the Research sidebar here because there was not enough space for it.
- Phone (640px and smaller): the menu links move under my name, and all the cards and videos are in one column. The news dates go above the text, and the contact details stack on top of each other. I also hide the banner pictures on the Research, Projects and Contact pages. They are just decoration, and on a small phone they push the real content too far down. The tables scroll sideways inside their own box, so the whole page does not scroll sideways.

3. Did you ignore any of the warnings or errors presented by the accessibility checker? If so, why does this not seem like an accessibility concern? If it's useful, you can consolidate your thoughts on multiple warnings/errors if the rationale is similar.

My site is not online yet, so I could not just give the checkers a link. Instead, I pasted the code of each page into the "text input" box on the W3C checker and the "Markup" tab on AChecker.
- HTML: all 4 pages pass the W3C Nu HTML Checker with no errors and no warnings.
- I also turned on "outline" and "image report" in the W3C checker and saved one more screenshot for each page (valid-html-*-outline.jpg). The outline shows my headings are in order, and the image report shows every image has alt text. It says "Not resolvable" next to the images, but that is only because I pasted the code, so the checker cannot open my image files.
- CSS: style.css passes the W3C CSS Validator (CSS level 3 + SVG) with no errors. All 4 pages use the same stylesheet, so I only saved one CSS screenshot (valid-css-style.jpg). It does show 6 warnings, all saying "Same color for background-color and border-color". That was on purpose. On my filled buttons, like the green filter button, I made the border the same color as the background so the button looks solid, so I left them as they are.
- Accessibility: I checked all 4 pages with AChecker (WCAG 2.0 Level AA). Every page has 0 known problems and 0 likely problems.

When I ran AChecker for the first time, it found 2 kinds of known problems. Honestly I did not know these were problems before, but they were easy to fix:
  - "i (italic) element used". I had used <i> tags for the Font Awesome icons, because that is how their examples do it. AChecker reads <i> as italic text, so I changed them all to <span>. The icons look exactly the same.
  - "Data table does not use id and headers attributes". I gave every header cell an id, and gave every data cell a headers attribute, in both tables. Now each cell is linked to its row and its column.

AChecker also gives a long list of "potential problems" (29 to 95 per page). These are things it cannot decide by itself, so it asks a person to look. I went through them one by one. I do not think they are real problems, and here is why:
  - Alt text / long description / image may be decorative: my alt texts already describe each picture in one sentence. None of my pictures have important text or data in them, so they do not need a long description.
  - Image may use color alone or have text with poor contrast: same reason. My pictures do not show any information through color or text.
  - Missing "skip to content" link: I do have one. It is the first link on every page, and it shows up when you press Tab.
  - Table may need summary / colgroup / thead: both tables already have caption, thead, tbody and scope, and they are pretty simple tables.
  - Headings may be used for formatting: I only use headings for real section titles, and they go in order.
  - Text direction / other languages: everything on my site is in English (lang="en").
  - Script may use color alone / cause flicker / UI not accessible: my script only shows and hides project cards. The buttons are real <button> elements with aria-pressed, and nothing on the page flashes.
  - Site map missing: there are only 4 pages, and the menu on every page links to all of them.
  - Repeated components / tab order: the header, menu and footer are the same on every page, in the same order.

Screenshot files:
  HTML:           valid-html-index.jpg, valid-html-research.jpg,
                  valid-html-projects.jpg, valid-html-contact.jpg
  HTML outline:   valid-html-index-outline.jpg, valid-html-research-outline.jpg,
                  valid-html-projects-outline.jpg, valid-html-contact-outline.jpg
  CSS:            valid-css-style.jpg (one file, all 4 pages share style.css)
  Accessibility:  valid-accessibility-index.jpg, valid-accessibility-research.jpg,
                  valid-accessibility-projects.jpg, valid-accessibility-contact.jpg

4. How long, in hours, did it take you to complete this assignment?

It took about 8 hours. I had a simple draft of the research website at the beginning of the summer. Thus, what I did was mainly add my new projects and research, like my summer research internship with Dr. Chen. Also, I added the videos and polished the format and design. Thus, it did not take a long time to make the website. The other things that took my time were using the website to check and debug my code, as well as revisions.

5. What online resources did you consult when completing this assignment? (list specific URLs, describe queries to Generative AI, or use of AI-based code completion)

Generative AI:
- Claude (Anthropic's AI assistant). I used Claude to draw the SVG pictures to keep them consistent. Additionally, I also asked about my bug.
Example: 
"I want to add some consistent SVG pictures for all my projects, and they should be related to projects. The updated one should be aligned with what I previously have."
Copy-paste my bug and then ask: "Why do I have these bugs? How should I revise it? Why is it wrong? Could you give me some suggestions?"

- Gemini (Nano Banana). I used it to turn my real photo into the illustrated profile picture.

Layout:
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- https://css-tricks.com/snippets/css/a-guide-to-flexbox/
- https://css-tricks.com/snippets/css/complete-guide-grid/
- https://developer.mozilla.org/en-US/docs/Web/CSS/position
- https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries
- https://developer.chrome.com/docs/devtools/device-mode

Other CSS I checked:
- https://developer.mozilla.org/en-US/docs/Web/CSS/::before
- https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio
- https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- https://caniuse.com/

HTML, tables and videos:
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form
- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe
- https://support.google.com/youtube/answer/171780

Colors, fonts and icons:
- https://coolors.co/
- https://www.fontpair.co/
- https://fonts.google.com/
- https://fontawesome.com/icons
- https://fontawesome.com/docs/web/dig-deeper/accessibility

Accessibility:
- https://www.w3.org/WAI/tutorials/tables/
- https://www.w3.org/WAI/tutorials/tables/multi-level/
- https://webaim.org/resources/contrastchecker/
- https://webaim.org/techniques/skipnav/
- https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-pressed

Validators:
- https://validator.w3.org/
- https://jigsaw.w3.org/css-validator/
- https://achecks.org/achecker/
- https://wave.webaim.org/

Inspiration:
- https://penghui-du.com/
- https://theacademicdesigner.com/category/websites-for-academics/
- https://www.founderjar.com/inspiration/academic-website-examples/

6. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

I didn't consult anyone at UCI. But my website is inspired by Penghui Du at the beginning of the summer. He also worked in the CANDY lab, where I did my summer research internship.

7. Is there anything special we need to know in order to run your code?

No setup is needed. Just open index.html in Chrome. All the pages, pictures and the stylesheet use relative paths, so they work on any computer. The fonts, icons and YouTube videos load from the internet, so please make sure the computer is online. If a video does not play when the page is opened as a local file, the "Open on YouTube" link under it opens the same video on YouTube.

