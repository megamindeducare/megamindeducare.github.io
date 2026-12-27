# Class 11-12 — Information and Communication Technology (English Version)
## Chapter 4: Introduction to Web Design and HTML

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি Megamind-এর জন্য সম্পাদকীয়ভাবে তৈরি original পাঠ, নিজের ভাষায় লেখা; মূল বই হুবহু নয় এবং BV-এর অনুবাদ-কপি নয় — BV ফাইল পড়া হয়নি। অধ্যায়ের নাম ও reported pages 114-144 শুধু কাজের নির্দেশনা থেকে নেওয়া; ছাপা পৃষ্ঠা সরাসরি যাচাই হয়নি — unverified। Lesson-এর নাম ও ভাগ সম্পাদকীয়। সব উদাহরণ, নাম, ঠিকানা ও সংখ্যা নিজের বানানো, কাল্পনিক practice হিসেবে চিহ্নিত। অন্যের লেখা, ছবি বা কোড কপি করা যাবে না; নিজের তৈরি বা অনুমতিপ্রাপ্ত উপকরণ ব্যবহার করতে হবে। অনলাইন নিরাপত্তা: password, PIN বা OTP কারও সঙ্গে শেয়ার করা যাবে না। Status: qc, verified নয়।

### Chapter Introduction
A website is how a school, a shop, a newspaper or a government office speaks to the whole world at once. Behind every neat page there is a plan: what pages are needed, how they are linked, where the files will live, and what name visitors will type. In this chapter we learn the structure and types of websites, how IP addresses, domain names and hosting work together, and how to build pages with HTML — headings, paragraphs, formatting, lists, links, images and tables — and finally how a finished site is published safely and legally.

### Learning Outcomes
1. Describe the structure of a website and classify websites by type and purpose.
2. Distinguish static and dynamic websites with suitable examples.
3. Explain IP address, domain name, DNS, URL and web hosting, and how they work together.
4. Write a correct basic HTML document with doctype, head and body sections.
5. Format text with headings, paragraphs, emphasis, line breaks and similar tags.
6. Create ordered, unordered and nested lists in HTML.
7. Insert hyperlinks and images with correct attributes and accessible alternative text.
8. Build HTML tables and describe the safe, legal steps of publishing a website.

### Lesson 1: Website Structure and Types of Websites
- **Objective:** Explain what a website is made of, how its pages are organised, and how websites are classified.
- **Key Words:** Website — a collection of related web pages under one domain — ওয়েবসাইট; Web page — a single document shown in a browser — ওয়েব পৃষ্ঠা; Home page — the main entry page of a website — প্রধান পৃষ্ঠা; Static website — fixed pages, the same for every visitor — স্থির ওয়েবসাইট; Dynamic website — pages built from a database or user input — পরিবর্তনশীল ওয়েবসাইট।
- **Detailed Explanation:** A website is a set of related web pages, images and other files stored on a server and reached through one domain name. The home page is the front door; from it, menus and hyperlinks lead to inner pages. Designers first plan the structure — how pages connect. In a linear structure pages follow one after another, like steps of a tutorial. In a hierarchical (tree) structure a home page branches into sections and sub-sections, like a college site with Admission, Departments and Notice sections. In a network structure many pages link to many others, as in a news site. By behaviour, a static website shows fixed files: the same notice page for everyone, changed only when the owner edits the file. A dynamic website generates pages from a database, so two visitors can see different content — for example, an examination result shown after entering a roll number (fictional practice). By purpose, websites may be personal, educational, commercial, government, news, entertainment or social. A good design is planned before coding: purpose, audience, page list, navigation, readable text, mobile-friendly layout, fast loading and respect for every visitor.

| Feature | Static website | Dynamic website |
|---|---|---|
| Content | Fixed in files | Generated from database/input |
| Example (fictional practice) | College history page | Result search by roll number |
| Updating | Edit and re-upload files | Update the database |
| Cost and complexity | Simple, cheaper | More complex, needs programming |
| Visitor interaction | Mostly reading | Forms, search, login |

- **Bangla Tips (বাংলা সহায়তা):** ওয়েবসাইট মানে অনেক পৃষ্ঠার সমষ্টি, আর হোম পেজ হলো তার সদর দরজা। স্ট্যাটিক সাইটে পৃষ্ঠা স্থির থাকে; ডায়নামিক সাইটে ডেটাবেস থেকে প্রত্যেকের জন্য আলাদা পৃষ্ঠা তৈরি হয়। কোড লেখার আগে পৃষ্ঠার তালিকা ও লিংকের পরিকল্পনা করে নাও।
- > **Definition Box:** Website = related web pages + files + one domain. Static = fixed content; Dynamic = content generated from data or user input.
- **Worked Examples:**
  1. A fictional college wants a history page that changes once a year and a result page where each student enters a roll number. **Answer:** History page — static; result page — dynamic, because the output depends on input and stored data.
  2. Sketch the structure of a fictional club site with Home, About, Events and Contact. **Answer:** Hierarchical structure: Home at the top, the other three pages branching below it, each linking back to Home.
     ```html
     <nav>
       <a href="index.html">Home</a> |
       <a href="about.html">About</a> |
       <a href="events.html">Events</a> |
       <a href="contact.html">Contact</a>
     </nav>
     ```
  3. A tutorial site forces readers to finish page 1 before page 2. **Answer:** This is a linear structure, suitable when order matters, such as step-by-step lessons.
- **svg-spec:** Symbolic tree diagram: one home-page rectangle at the top branching by lines to three section rectangles, each branching to two small page rectangles; no human faces.
- **Safe Practical Task:** On paper, draw the page structure of a fictional science club website with at least five pages; label the structure type. Do not copy any real site's text or logo.
- **⚠ Common Mistakes:** Calling a single web page a website; choosing a dynamic system where a simple static page is enough; starting to code before planning pages and navigation.
- **Try Yourself:** A page that shows a different result for each roll number entered is which type? **Answer:** A dynamic web page.

### Lesson 2: IP Address, Domain Name, DNS and Hosting
- **Objective:** Explain how a visitor's browser finds and receives a website.
- **Key Words:** IP address — numeric address of a device or server on a network — আইপি ঠিকানা; Domain name — human-readable name of a website — ডোমেইন নাম; DNS — system translating domain names into IP addresses — ডোমেইন নাম ব্যবস্থা; Hosting — storing website files on a server for visitors — হোস্টিং; URL — full address of a web page or resource — ওয়েব ঠিকানা।
- **Detailed Explanation:** Computers find each other by IP addresses — numbers such as 203.0.113.25 (fictional practice). People remember names better, so a website registers a domain name such as greenfieldcollege.edu.bd (fictional practice). The ending hints at the type or country: .edu for education, .gov for government, .com for commercial use, .org for organisations and .bd for Bangladesh. When a visitor types a domain, DNS translates the name into the server's IP address, the browser asks that server for the page, and the server sends the files back. A URL is the complete address: protocol (https for secure transfer), domain name and path to a specific page. Hosting is the service that stores the site's files on a server that stays online; shared hosting places many sites on one server and is cheaper, while dedicated hosting reserves a whole server for one large site. Domain registration and hosting are separate services, though one company may sell both. Choosing a short, correctly spelled domain and a reliable host with backup and security support is part of responsible web design.

| Part of a URL (fictional practice) | Example | Meaning |
|---|---|---|
| Protocol | https | Secure rules for transferring data |
| Subdomain | www | A named section of the site |
| Domain name | greenfieldcollege | Registered name |
| Extension | .edu.bd | Education, Bangladesh |
| Path | /notice.html | The specific page requested |

- **Bangla Tips (বাংলা সহায়তা):** IP ঠিকানা হলো সংখ্যার ঠিকানা, ডোমেইন হলো মনে রাখার মতো নাম, আর DNS নামকে সংখ্যায় বদলে দেয়। হোস্টিং মানে সার্ভারে ফাইল রেখে সারাক্ষণ অনলাইনে রাখা। ডোমেইন কেনা আর হোস্টিং কেনা আলাদা দুটি সেবা।
- > **Definition Box:** Publishing chain: domain name → DNS → IP address → hosting server → web page in the visitor's browser. URL = protocol + domain + path.
- **Worked Examples:**
  1. Break https://www.greenfieldcollege.edu.bd/notice.html (fictional practice) into parts. **Answer:** Protocol https; subdomain www; domain greenfieldcollege.edu.bd; path /notice.html.
  2. A site opens by its IP address but not by its name. **Answer:** The hosting server is running, but DNS translation is failing — check the domain's DNS settings.
  3. A small fictional club needs a cheap site with five pages. **Answer:** Shared hosting is enough; a dedicated server would be unnecessary cost.
     ```html
     <p>Visit our notice page:
       <a href="https://www.greenfieldcollege.edu.bd/notice.html">College Notice</a>
     </p>
     ```
- **svg-spec:** Symbolic flow: browser window box → arrow to a DNS book icon → arrow to a server tower box labelled with an IP number → arrow back to the browser; no human faces.
- **Safe Practical Task:** Write three fictional domain names for a school, a shop and a government office with suitable endings, and explain each choice. Do not register or buy anything.
- **⚠ Common Mistakes:** Thinking domain and hosting are the same service; misspelling a domain and trusting a look-alike site — always check spelling before entering any password; sharing hosting account passwords with others.
- **Try Yourself:** Which system translates a domain name into an IP address? **Answer:** DNS (Domain Name System).

### Lesson 3: HTML Document Structure — Tags, Elements and Attributes
- **Objective:** Write a valid basic HTML page and explain tags, elements and attributes.
- **Key Words:** HTML — HyperText Markup Language, structures web pages — এইচটিএমএল; Tag — an instruction written in angle brackets — ট্যাগ; Element — opening tag, content and closing tag together — উপাদান; Attribute — extra information inside an opening tag — বৈশিষ্ট্য; Browser — software that displays web pages — ব্রাউজার।
- **Detailed Explanation:** HTML is not a programming language; it is a markup language that describes the structure of a page — what is a heading, what is a paragraph, where a link goes. Most elements have an opening tag, content and a closing tag, such as `<p>Welcome</p>`. A few elements are empty and have no closing tag, such as `<br>` for a line break and `<img>` for an image. Attributes sit inside the opening tag and add information, for example `href` in a link or `src` in an image; attribute values are written in quotation marks. Every modern page begins with `<!DOCTYPE html>`, then an `<html>` element containing a `<head>` section (title and information about the page, not shown in the page area) and a `<body>` section (everything visible). The `<title>` text appears on the browser tab. Files are saved with the .html extension and opened in a browser to see the result. Neat indentation and closing every tag in the correct order keep code readable and error-free.

| Part | Tag | Job |
|---|---|---|
| Document type | `<!DOCTYPE html>` | Declares an HTML5 document |
| Root element | `<html>...</html>` | Wraps the whole page |
| Head section | `<head>...</head>` | Title and page information |
| Title | `<title>...</title>` | Text on the browser tab |
| Body section | `<body>...</body>` | Visible content of the page |

- **Bangla Tips (বাংলা সহায়তা):** HTML প্রোগ্রামিং ভাষা নয়, এটি পৃষ্ঠার কাঠামো সাজানোর ভাষা। বেশিরভাগ ট্যাগ জোড়ায় আসে — খোলা ও বন্ধ। head-এ থাকে শিরোনামের তথ্য, body-তে থাকে চোখে দেখা সবকিছু।
- > **Definition Box:** Element = opening tag + content + closing tag. Attribute = name="value" inside the opening tag. Page = doctype + html + head + body.
- **Worked Examples:**
  1. Write the smallest complete page showing "Assalamu Alaikum" as a heading. **Answer:**
     ```html
     <!DOCTYPE html>
     <html>
     <head>
       <title>My First Page</title>
     </head>
     <body>
       <h1>Assalamu Alaikum</h1>
     </body>
     </html>
     ```
  2. In `<a href="notice.html">Notice</a>`, name the element, attribute and content. **Answer:** Element is the whole anchor; attribute is href="notice.html"; content is the word Notice.
  3. A student's title text appears inside the page instead of the tab. **Answer:** The `<title>` was probably placed in the body; move it into the head section.
- **svg-spec:** Symbolic nested boxes: outer html box containing a small head box with a title strip and a larger body box with heading and text lines; no human faces.
- **Safe Practical Task:** In a plain text editor, type the worked example 1 page yourself, save it as practice.html on your own device, and open it in a browser. Do not upload it anywhere.
- **⚠ Common Mistakes:** Forgetting `<!DOCTYPE html>`; leaving tags unclosed; writing attribute values without quotation marks; saving the file as .txt and wondering why tags are visible.
- **Try Yourself:** Which section holds the visible content of a page? **Answer:** The `<body>` section.


### Lesson 4: Text Formatting and Lists
- **Objective:** Format headings and paragraphs and build ordered, unordered and nested lists.
- **Key Words:** Heading — a title line, from h1 (largest) to h6 — শিরোনাম; Paragraph — a block of text in p tags — অনুচ্ছেদ; Emphasis — stressing text, usually shown in italics — জোর দেওয়া; Ordered list — numbered list using ol and li — ক্রমিক তালিকা; Unordered list — bulleted list using ul and li — অক্রমিক তালিকা।
- **Detailed Explanation:** Headings `<h1>` to `<h6>` organise a page like chapter and section titles; a page normally has one main `<h1>`. Paragraphs use `<p>`. Inside text, `<strong>` marks important text (usually bold), `<em>` marks emphasis (usually italic), `<br>` breaks a line without a new paragraph, and `<hr>` draws a horizontal rule. Subscripts and superscripts use `<sub>` and `<sup>`, useful for H<sub>2</sub>O or x<sup>2</sup>. Lists present items neatly: an ordered list `<ol>` numbers its `<li>` items — good for steps; an unordered list `<ul>` shows bullets — good for items without order. Lists can be nested, placing one list inside an item of another, for example subjects with their chapters. The `type` attribute can change numbering style (1, A, a, I, i) or bullet style, and `start` can begin numbering from a chosen value. Formatting should serve meaning and readability, not decoration alone: clear headings help every reader, including those using screen readers.

| Tag | Meaning | Typical use (fictional practice) |
|---|---|---|
| `<h1>`–`<h6>` | Headings, largest to smallest | Page title, section titles |
| `<p>` | Paragraph | Body text |
| `<strong>` | Important text | Key term or warning |
| `<em>` | Emphasised text | Stressed word |
| `<br>` / `<hr>` | Line break / horizontal rule | Address lines / section divider |
| `<ol>` / `<ul>` with `<li>` | Numbered / bulleted list | Steps / items |

- **Bangla Tips (বাংলা সহায়তা):** h1 সবচেয়ে বড় শিরোনাম, h6 সবচেয়ে ছোট। ধাপ বোঝাতে নম্বরযুক্ত ol, আর সাধারণ আইটেমে বুলেটযুক্ত ul ব্যবহার করো। তালিকার প্রতিটি আইটেম li ট্যাগে থাকে।
- > **Definition Box:** Headings h1–h6 give structure; p gives paragraphs; ol = ordered (numbered), ul = unordered (bullets), li = each list item.
- **Worked Examples:**
  1. Show a title, a paragraph with one important word, and a line break. **Answer:**
     ```html
     <h1>Science Club</h1>
     <p>Our club meets every <strong>Thursday</strong>.<br>
     New members are welcome.</p>
     ```
  2. List three steps to save an HTML file in order. **Answer:**
     ```html
     <ol>
       <li>Write the code in a text editor.</li>
       <li>Save the file with a .html extension.</li>
       <li>Open the file in a browser.</li>
     </ol>
     ```
  3. Make a nested list: ICT with chapters Web Design and Programming. **Answer:**
     ```html
     <ul>
       <li>ICT
         <ul>
           <li>Web Design</li>
           <li>Programming</li>
         </ul>
       </li>
       <li>Mathematics</li>
     </ul>
     ```
- **svg-spec:** Symbolic page outline showing a large heading bar, two text lines, a numbered list of three lines and a bulleted list of three lines; no human faces.
- **Safe Practical Task:** Write HTML for a fictional class routine notice with one h1, two paragraphs and an unordered list of four subjects; preview it locally only.
- **⚠ Common Mistakes:** Using headings only to make text big instead of showing structure; forgetting `</li>` or closing the list; using many `<br>` tags to fake paragraphs instead of `<p>`.
- **Try Yourself:** Which list type is best for the steps of an experiment? **Answer:** An ordered list (`<ol>`), because the order matters.

### Lesson 5: Hyperlinks and Images
- **Objective:** Create internal, external and e-mail links, and insert images correctly and accessibly.
- **Key Words:** Hyperlink — clickable text or image leading to another resource — হাইপারলিংক; Anchor tag — the a tag that creates a link — অ্যাংকর ট্যাগ; Attribute href — address the link points to — লিংকের ঠিকানা; Image tag — the img tag that inserts a picture — ছবির ট্যাগ; Alt text — alternative text describing an image — বিকল্প লেখা।
- **Detailed Explanation:** Links are the threads of the web. The anchor tag `<a href="...">text</a>` makes its content clickable. A relative link points to a file in the same site, such as `href="about.html"`; an absolute link gives the full URL of another site, such as `href="https://www.example.edu.bd/"` (fictional practice). Links can also jump to a section of the same page using an id, or open an e-mail program with `href="mailto:..."`. Adding `target="_blank"` opens the destination in a new tab; use it sparingly. Images are inserted with the empty tag `<img src="photo.jpg" alt="...">`, where src gives the file path and alt describes the image for screen readers and for when the image cannot load. Width and height attributes can set display size, but very large image files slow the page, so images should be resized and compressed before use. Only your own photos or images you have permission or a licence to use may be published — copying others' pictures, text or designs without permission violates copyright. Meaningful link text such as "Admission notice" is better than "click here".

| Link/image type | Example code (fictional practice) | Use |
|---|---|---|
| Relative link | `<a href="about.html">About</a>` | Page in the same site |
| Absolute link | `<a href="https://www.example.edu.bd/">College site</a>` | Another website |
| Same-page link | `<a href="#notice">Go to notice</a>` | Section with id="notice" |
| E-mail link | `<a href="mailto:club@example.com">Mail us</a>` | Opens mail program |
| Image | `<img src="garden.jpg" alt="College garden">` | Picture with description |

- **Bangla Tips (বাংলা সহায়তা):** লিংক তৈরি হয় a ট্যাগে, ঠিকানা থাকে href-এ। ছবি বসে img ট্যাগে, ফাইলের পথ src-তে আর ছবির বর্ণনা alt-এ। অন্যের ছবি বা লেখা অনুমতি ছাড়া ব্যবহার করা যাবে না।
- > **Definition Box:** Link = `<a href="address">text</a>`. Image = `<img src="file" alt="description">`. Alt text is compulsory for accessibility.
- **Worked Examples:**
  1. Link the words "Class Routine" to routine.html in the same folder. **Answer:** `<a href="routine.html">Class Routine</a>`
  2. Insert your own photo lab.jpg with a description and width 300. **Answer:**
     ```html
     <img src="lab.jpg" alt="Students' computer laboratory" width="300">
     ```
  3. Make an image clickable so it opens the gallery page. **Answer:**
     ```html
     <a href="gallery.html">
       <img src="garden.jpg" alt="College garden — open gallery">
     </a>
     ```
- **svg-spec:** Symbolic diagram: a text label with an underline and arrow pointing to a second page rectangle, beside a framed mountain-and-sun picture icon with an alt label; no human faces.
- **Safe Practical Task:** Build a local practice page linking two of your own HTML files to each other, and insert one image you created yourself with proper alt text. Do not download or reuse anyone else's image.
- **⚠ Common Mistakes:** Forgetting alt text; wrong file path so the image shows as broken; link text like "click here" that explains nothing; publishing copied photos or text without permission.
- **Try Yourself:** Which attribute of the img tag describes the image for screen readers? **Answer:** The alt attribute.

### Lesson 6: HTML Tables and Publishing a Website
- **Objective:** Build tables with rows, columns and headings, and describe how a website is published safely.
- **Key Words:** Table — data arranged in rows and columns — ছক বা টেবিল; Row — a horizontal line of cells, tr tag — সারি; Header cell — a heading cell, th tag — শিরোনাম ঘর; Data cell — an ordinary cell, td tag — তথ্যের ঘর; Publishing — making a website available to visitors online — প্রকাশ করা।
- **Detailed Explanation:** Tables suit data that belongs in rows and columns, such as a class routine or a price list. A table begins with `<table>`; each row is `<tr>`; heading cells are `<th>` (bold and centred by default) and data cells are `<td>`. The `border` attribute can draw visible borders in simple practice pages, while real sites style tables with CSS. Cells can span columns with `colspan` and rows with `rowspan`. Tables should present data, not lay out whole pages. When the site is ready, publishing follows clear steps: finish and test every page and link locally; register a domain name; buy hosting; upload the files to the server (often with an FTP program or the host's file manager), keeping the home page named index.html; connect the domain to the hosting through DNS settings; then visit the site as a visitor would, checking pages, links, images and mobile view. After publishing, keep backups, update content, use strong unique passwords for hosting and domain accounts, enable two-step verification where available, and never share password, PIN or OTP with anyone claiming to be support staff. Publish only original or permitted content, respect privacy — never post others' personal information or photos without consent — and remove or correct anything found to be wrong.

| Tag/attribute | Job | Example (fictional practice) |
|---|---|---|
| `<table>` | Starts the table | `<table border="1">` |
| `<tr>` | One row | `<tr>...</tr>` |
| `<th>` | Heading cell | `<th>Day</th>` |
| `<td>` | Data cell | `<td>Sunday</td>` |
| `colspan` | Cell spans columns | `<td colspan="2">Holiday</td>` |
| `rowspan` | Cell spans rows | `<td rowspan="2">Lab</td>` |

- **Bangla Tips (বাংলা সহায়তা):** টেবিলে সারি হয় tr দিয়ে, শিরোনাম ঘর th আর সাধারণ ঘর td। প্রকাশের ধাপ: আগে নিজের কম্পিউটারে পরীক্ষা, তারপর ডোমেইন ও হোস্টিং, ফাইল আপলোড, শেষে দর্শকের মতো করে যাচাই। হোম পেজের নাম সাধারণত index.html।
- > **Definition Box:** Table = table + tr (rows) + th (headings) + td (data). Publishing = test locally → domain → hosting → upload index.html and files → DNS → verify as a visitor.
- **Worked Examples:**
  1. Make a two-column routine table with a heading row. **Answer:**
     ```html
     <table border="1">
       <tr><th>Day</th><th>First Period</th></tr>
       <tr><td>Sunday</td><td>ICT</td></tr>
       <tr><td>Monday</td><td>Mathematics</td></tr>
     </table>
     ```
  2. A notice cell must cover both columns. **Answer:** `<tr><td colspan="2">College closed on Friday</td></tr>`
  3. A student's uploaded site shows a file list instead of the home page. **Answer:** The home page is probably not named index.html, or it was uploaded to the wrong folder — rename and re-upload it to the main web folder, then test again.
- **svg-spec:** Symbolic grid of three rows and three columns with the top row shaded as headings, beside an upward arrow from a folder icon to a server box; no human faces.
- **Safe Practical Task:** Create a local page with a 3-row table of fictional club activities, then write a publishing checklist on paper. Do not buy hosting, register a domain or upload anything for this task.
- **⚠ Common Mistakes:** Mixing up th and td; forgetting to close rows; publishing without testing links; using weak or shared passwords for hosting accounts; posting others' photos or personal data without consent.
- **Try Yourself:** What is the usual file name of a website's home page? **Answer:** index.html.

### Chapter Summary
A website is a collection of related pages organised in a linear, hierarchical or network structure, and it may be static (fixed files) or dynamic (generated from a database). Visitors reach it through a domain name, which DNS translates into the server's IP address; the files live on a hosting server, and each page has a URL. HTML structures pages with elements made of tags, content and attributes, arranged as doctype, html, head and body. Headings, paragraphs, strong, em, br and hr format text; ol, ul and li build lists. The anchor tag creates links and the img tag inserts images with alt text. Tables use table, tr, th and td. Publishing means testing locally, arranging domain and hosting, uploading files with index.html as the home page, connecting DNS and verifying the live site — always with original or permitted content and strong account security.

### Revision
- Structure types: linear, hierarchical (tree), network; static = fixed, dynamic = database-driven.
- Chain to a page: domain → DNS → IP address → hosting server → browser; URL = protocol + domain + path.
- Page skeleton: `<!DOCTYPE html>`, html, head with title, body with visible content.
- Text: h1–h6, p, strong, em, br, hr, sub, sup; lists: ol/ul with li, nesting allowed.
- Links: `<a href="...">text</a>`; images: `<img src="..." alt="...">` — alt is compulsory.
- Tables: table, tr, th, td, colspan, rowspan; publish: test → domain → hosting → upload → DNS → verify.

### Key Terms
Website, web page, home page, static website, dynamic website, IP address, domain name, DNS, hosting, URL, HTML, tag, element, attribute, browser, heading, paragraph, ordered list, unordered list, hyperlink, anchor tag, alt text, table, row, header cell, data cell, publishing, index.html.

### Exam Tips
- In code questions, write the complete skeleton — doctype, html, head, title, body — before the asked content; marks are given for structure.
- Close every tag in the reverse order of opening, and put attribute values in quotation marks.
- For comparison questions (static vs dynamic, ol vs ul, th vs td) answer with a small table.
- Always include alt text with img and meaningful text inside links; examiners check these.
- In publishing answers, write the steps in order and add one safety point: strong password, never share password/PIN/OTP, original content only.

### Practice Exercises (অনুশীলনী)
1. Draw and label the hierarchical structure of a fictional college website with six pages.
2. Compare static and dynamic websites in a table with one example of each.
3. Write a fictional URL and label its protocol, subdomain, domain, extension and path.
4. Explain, step by step, what happens between typing a domain name and seeing the page.
5. Write a complete HTML page whose title is "My College" and whose body has an h1 and one paragraph.
6. Write HTML for an ordered list of four steps to open a saved web page.
7. Write HTML linking the words "Admission Notice" to notice.html, and inserting your own image campus.jpg with alt text.
8. Build a table of three rows showing fictional subjects and their teachers.
9. List the steps of publishing a website in correct order, with one safety rule for each account used.
10. A page shows a broken image icon and a link that goes nowhere. Write two possible causes and fixes for each.

### MCQ
1. A dynamic website is one whose pages— a) never change b) are generated from a database or user input c) have no links d) work without a server **Answer: b** — Dynamic pages are built from stored data or visitor input, so content can differ per visitor.
2. In a hierarchical website structure, pages are organised— a) like a tree branching from the home page b) in one straight line only c) without any links d) inside a single file **Answer: a** — The home page branches into sections and sub-sections.
3. Which ending usually indicates an educational institution in Bangladesh? a) .com.bd b) .gov.bd c) .edu.bd d) .org.bd **Answer: c** — .edu means education and .bd means Bangladesh.
4. Hosting means— a) registering a name b) designing a logo c) writing HTML d) storing website files on a server for visitors **Answer: d** — The hosting server keeps the files online for visitors.
5. Every HTML5 document should begin with— a) `<!DOCTYPE html>` b) `<body>` c) `<title>` d) `<head>` **Answer: a** — The doctype declaration comes first and declares the document type.
6. The visible content of a page is written inside— a) `<head>` b) `<body>` c) `<title>` d) `<!DOCTYPE html>` **Answer: b** — Everything visitors see belongs in the body section.
7. In `<img src="lab.jpg" alt="Computer lab">`, src and alt are— a) elements b) closing tags c) attributes d) headings **Answer: c** — Attributes inside the opening tag add extra information.
8. The largest heading tag is— a) `<h1>` b) `<h6>` c) `<head>` d) `<hr>` **Answer: a** — h1 is the main, largest heading; h6 is the smallest.
9. Which tag breaks a line without starting a new paragraph? a) `<p>` b) `<hr>` c) `<li>` d) `<br>` **Answer: d** — br is an empty element that forces a line break.
10. A numbered list is created with— a) `<ul>` b) `<ol>` c) `<li>` alone d) `<dl>` only **Answer: b** — ol is the ordered list; its items use li.
11. The attribute that holds a link's destination is— a) src b) alt c) href d) border **Answer: c** — In the anchor tag, href gives the address the link points to.
12. Alt text in an image is mainly for— a) describing the image to screen readers and when it cannot load b) making the image bigger c) adding a border d) linking the image **Answer: a** — Alt text keeps the page understandable and accessible.
13. In a table, a heading cell is written with— a) `<td>` b) `<tr>` c) `<table>` d) `<th>` **Answer: d** — th marks header cells; td marks ordinary data cells.
14. To make one cell span two columns, use— a) rowspan="2" b) colspan="2" c) border="2" d) width="2" **Answer: b** — colspan stretches a cell across columns.
15. The usual home page file name on a hosting server is— a) home.txt b) main.doc c) index.html d) page1.png **Answer: c** — Servers show index.html automatically as the home page.

### Short Questions
1. **What is the difference between a website and a web page?** A web page is a single document; a website is a collection of related pages and files under one domain.
2. **Why do we need DNS?** People remember domain names, but computers route data by IP addresses; DNS translates each name into its server's IP address.
3. **Domain registration and hosting — are they the same?** No. Registration reserves the name; hosting stores the files on a server. They are separate services.
4. **What is an HTML element?** An opening tag, its content and its closing tag together, for example `<p>Welcome</p>`.
5. **When should an ordered list be used instead of an unordered list?** When the order of items matters, such as steps of a process or a ranking.
6. **Write the code to link "Notice" to notice.html.** `<a href="notice.html">Notice</a>`
7. **Why is alt text compulsory with images?** It describes the image for screen-reader users and shows meaningful text if the image fails to load.
8. **Name two safety rules for publishing a website.** Use strong, unique passwords with two-step verification and never share password/PIN/OTP; publish only original or permitted content and others' personal data only with consent.

### Creative Questions
1. **Stimulus:** Greenfield College (fictional practice) has a history page that changes once a year, a notice page updated by office staff, and a result page where students enter a roll number to see their own result. The principal asks whether one kind of website can serve all three.
   - a) What is a static website? **Answer:** A website whose pages are fixed files, shown the same to every visitor and changed only by editing the files.
   - b) Why is the result page dynamic? **Answer:** Its content is generated from a database according to each student's input, so different visitors see different results.
   - c) Classify the three pages and justify each. **Answer:** History — static, because it rarely changes; notice — static or lightly dynamic, since staff can edit a file or update through a simple system; result — dynamic, because it needs stored data and per-student output.
   - d) Advise the principal on a suitable plan. **Answer:** Use one website with a mix: static pages for history and general information, and a dynamic, database-backed section for results with login or roll-number checking, regular backup and strong admin passwords. This keeps cost low where content is fixed and adds power only where interaction is needed.
2. **Stimulus:** Rina (fictional practice) writes this code for her club page:
   ```html
   <html>
   <head><title>Science Club</head>
   <body>
   <h1>Science Club
   <p>We meet on Thursday.
   <img src="club.jpg">
   </body>
   </html>
   ```
   The page shows, but her teacher says it has errors.
   - a) Which declaration is missing at the top? **Answer:** `<!DOCTYPE html>`.
   - b) Why is the title code faulty? **Answer:** The `<title>` element is not closed; it should be `<title>Science Club</title>` inside the head.
   - c) Identify two more errors and their effects. **Answer:** `<h1>` and `<p>` are unclosed, which can disturb the layout of following content; the img tag has no alt attribute, so screen-reader users get no description and a broken image shows nothing meaningful.
   - d) Rewrite the page correctly. **Answer:**
     ```html
     <!DOCTYPE html>
     <html>
     <head>
       <title>Science Club</title>
     </head>
     <body>
       <h1>Science Club</h1>
       <p>We meet on Thursday.</p>
       <img src="club.jpg" alt="Science club members at work">
     </body>
     </html>
     ```
     Every element is closed in order, the doctype is present, and the image carries alt text.
3. **Stimulus:** A fictional debating society has finished five HTML pages, including index.html, a routine table page and a gallery with members' own photos. They want the site online before their annual competition, and one member suggests copying a famous society's design and photos to save time.
   - a) What is web hosting? **Answer:** Storing the website's files on a server that stays online so visitors can reach them through the domain name.
   - b) Why must the home page be named index.html? **Answer:** Servers automatically serve index.html when a visitor opens the domain, so the home page appears without typing a file name.
   - c) Write the publishing steps in order. **Answer:** Test all pages and links locally; register a domain; buy hosting; upload files keeping index.html in the main web folder; connect the domain through DNS; visit the live site and check every page, link, image and mobile view; keep backups.
   - d) Evaluate the suggestion to copy another society's design and photos. **Answer:** It should be rejected. Copying design, text or photos without permission violates copyright and can bring complaints or removal of the site; members' own photos also need each person's consent before publishing. The society should use its own simple design and permitted images, protect hosting and domain accounts with strong unique passwords and two-step verification, and never share password, PIN or OTP with anyone.
