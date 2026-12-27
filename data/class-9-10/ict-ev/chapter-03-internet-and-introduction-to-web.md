# Class 9-10 — Information and Communication Technology (English Version)
## Chapter 3: Internet and Introduction to Web

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি Megamind-এর জন্য সম্পাদকীয়ভাবে তৈরি original পাঠ, নিজের ভাষায় লেখা; মূল বই হুবহু নয় এবং BV-এর অনুবাদ-কপি নয়। সূত্র: PBS guide 2026 + bcsjobguide + rehmanahmad-এ এই বইয়ের 6 chapters-এর নাম/ক্রম মিলেছে; ছাপা পৃষ্ঠা সরাসরি যাচাই হয়নি — unverified। Lesson-এর নাম সম্পাদকীয়। সব উদাহরণ ও সংখ্যা নিজের বানানো, কাল্পনিক practice হিসেবে চিহ্নিত। অনলাইন নিরাপত্তা: password, PIN বা OTP কারও সঙ্গে শেয়ার করা যাবে না। Status: qc, verified নয়।

### Chapter Introduction
The Internet connects computers and phones across the world so that people can share information, learn, communicate and receive services from home. In this chapter we learn how a device joins the Internet, how websites and web pages work, how to search and use e-mail safely, and how online services such as e-learning, e-governance and e-commerce help everyday life in Bangladesh.

### Learning Outcomes
1. Explain what the Internet is and how a device connects to it.
2. Distinguish modem, router, ISP, IP address and domain name.
3. Describe websites, web pages, URLs, browsers and search engines.
4. Use e-mail and online communication tools safely and politely.
5. Explain e-learning, e-governance, e-medicine and e-commerce with examples.
6. Identify types of websites and basic ideas of web design and HTML.
7. Protect personal information, passwords and accounts online.
8. Judge whether online information is trustworthy before using or sharing it.

### Lesson 1: What the Internet Is and How We Connect
- **Objective:** Define the Internet and name the equipment and services needed for a connection.
- **Key Words:** Internet — worldwide network of networks — ইন্টারনেট; Network — connected devices sharing data — নেটওয়ার্ক; ISP — Internet Service Provider — ইন্টারনেট সেবাদাতা; Modem — device converting signals for the line — মডেম; Router — device sharing one connection among many devices — রাউটার।
- **Detailed Explanation:** The Internet is a global network joining millions of smaller networks. Data travels in small packets through cables, optical fibre and wireless links. To connect at home we need a device (computer or phone), a modem or optical network unit, often a router to share the connection by Wi-Fi, and a subscription from an ISP. Mobile data connects through the mobile operator's network instead. Bandwidth, measured in Mbps, describes how much data can move per second; higher bandwidth usually means faster loading, but real speed also depends on signal quality and how many people share the line.

| Item | Main job | Example use (fictional practice) |
|---|---|---|
| Modem/ONU | Connects home line to ISP network | Fibre line enters the house |
| Router | Shares connection, gives local addresses | Phone and laptop use one line |
| ISP | Sells and maintains Internet access | Monthly broadband package |
| Wi-Fi | Wireless local link | Phone connects without cable |
| Mobile data | Internet through mobile network | Using phone outside home |

- **বাংলা সহায়তা:** ইন্টারনেট হলো বিশ্বজোড়া নেটওয়ার্কের জাল। বাসায় লাইন আনে মডেম, ভাগ করে দেয় রাউটার, আর সেবা দেয় ISP।
- > **Definition/Formula Box:** Internet = network of networks using common rules (protocols) to exchange data packets.
- **Worked Examples:**
  1. A family (fictional practice) has one fibre line but three phones and a laptop. Solution: connect the line to a router; all devices join by Wi-Fi and share the line.
  2. A page loads slowly although the package is fast. Possible causes: weak Wi-Fi signal, many users at once, or a busy server — check each before blaming the package.
  3. A student outside home needs a map. Mobile data can connect the phone without any home equipment.
- **svg-spec:** Symbolic diagram: house icon → modem box → router with Wi-Fi arcs → phone/laptop icons, and a cloud labelled Internet; no human faces.
- **Safe Practical Task:** At school or home, list (without touching settings) which devices connect by cable and which by Wi-Fi; never share the Wi-Fi password outside the family.
- **⚠ Common Mistakes:** Thinking Wi-Fi and Internet are the same — Wi-Fi is only the local wireless link; thinking a router alone gives Internet without an ISP line.
- **Try Yourself:** Which device shares one home connection among many devices? **Answer:** The router.

### Lesson 2: IP Address, Domain Name and URL
- **Objective:** Explain how computers and websites are addressed and found.
- **Key Words:** IP address — numeric address of a device on a network — আইপি ঠিকানা; Domain name — human-readable name of a website — ডোমেইন নাম; DNS — system translating names to IP addresses — ডিএনএস; URL — full address of a web resource — ওয়েব ঠিকানা; Server — computer providing services to others — সার্ভার।
- **Detailed Explanation:** Every device on a network needs an address so data reaches the right place; this is the IP address, written as numbers (for example 192.168.1.10 is a typical home-network style address — fictional practice). Numbers are hard to remember, so websites also have domain names such as example.edu.bd (fictional practice). DNS works like a phone book, translating the name into the server's IP address. A URL gives the complete address of a page: protocol (https), domain name, and path to the page. The ending of a domain hints at its type or country: .edu for education, .gov for government, .com for commercial, and .bd for Bangladesh.

| URL part | Example (fictional practice) | Meaning |
|---|---|---|
| Protocol | https | Secure transfer rules |
| Subdomain | www | A named section of the site |
| Domain | myschool | Registered name |
| Extension | .edu.bd | Education, Bangladesh |
| Path | /notice | Specific page |

- **বাংলা সহায়তা:** IP ঠিকানা সংখ্যায় লেখা ঠিকানা; ডোমেইন নাম মানুষের মনে রাখার মতো নাম; DNS নামকে সংখ্যার ঠিকানায় বদলে দেয়।
- > **Definition/Formula Box:** URL = protocol + domain name + path. DNS: domain name → IP address.
- **Worked Examples:**
  1. In https://www.myschool.edu.bd/notice (fictional practice), the domain is myschool.edu.bd and the path is /notice.
  2. Two websites cannot share the exact same domain name, just as two houses cannot share one exact address.
  3. If DNS fails, a site may open by IP address but not by name — the name-translation step is broken.
- **svg-spec:** Symbolic flow: browser box → DNS book icon → server box with IP label; arrows only, no faces.
- **Safe Practical Task:** Write three domain endings you have seen (.edu.bd, .gov.bd, .com) and guess the type of organisation; do not log in anywhere for this task.
- **⚠ Common Mistakes:** Confusing domain name with IP address; typing a look-alike domain and trusting it — always check spelling before entering a password.
- **Try Yourself:** What does DNS do? **Answer:** It translates a domain name into an IP address.

### Lesson 3: Websites, Web Pages, Browsers and Search Engines
- **Objective:** Distinguish website, web page, browser and search engine, and search effectively.
- **Key Words:** Website — collection of related web pages — ওয়েবসাইট; Web page — single document on the web — ওয়েব পৃষ্ঠা; Browser — software for viewing web pages — ব্রাউজার; Search engine — tool indexing pages for searching — সার্চ ইঞ্জিন; Hyperlink — clickable link to another page — হাইপারলিংক।
- **Detailed Explanation:** A website is a collection of related web pages stored on a server; the first page is usually the home page. A web browser (such as Chrome, Firefox or Edge) requests pages and displays text, images and video. A search engine keeps an index of pages and returns matching results for keywords. Good searching uses specific keywords, quotation marks for exact phrases, and checks the source: who published it, when, and whether other trusted sites agree. Hyperlinks connect pages, which is why the system is called a "web".

| Tool | What it does | Not the same as |
|---|---|---|
| Browser | Displays web pages | Search engine |
| Search engine | Finds pages by keywords | The whole Internet |
| Website | Set of related pages | One single page |
| Home page | Entry page of a site | Browser start page (may differ) |

- **বাংলা সহায়তা:** ওয়েবসাইট অনেক পৃষ্ঠার সমষ্টি; ব্রাউজার পৃষ্ঠা দেখায়; সার্চ ইঞ্জিন খুঁজে দেয়। খোঁজার সময় নির্দিষ্ট শব্দ ব্যবহার করলে ভালো ফল পাওয়া যায়।
- > **Definition/Formula Box:** Search smart: specific keywords + check source + compare at least two trusted sites.
- **Worked Examples:**
  1. To find a school notice (fictional practice), searching the school name plus "notice" works better than searching only "notice".
  2. A result from an unknown blog claims a holiday; verify on the official education website before believing it.
  3. Clicking a blue underlined word jumps to another page — that word is a hyperlink.
- **svg-spec:** Symbolic web: central home-page rectangle linked by lines to four page rectangles; no faces.
- **Safe Practical Task:** With a teacher's permission, search for "photosynthesis class 9" and note which two results look most trustworthy and why.
- **⚠ Common Mistakes:** Calling the browser "the Internet"; believing the first search result without checking; downloading files from unknown sites.
- **Try Yourself:** Which software displays web pages? **Answer:** A web browser.

### Lesson 4: E-mail and Online Communication
- **Objective:** Use e-mail and messaging politely and safely.
- **Key Words:** E-mail — electronic mail sent over a network — ই-মেইল; Inbox — folder receiving messages — ইনবক্স; Attachment — file sent with a message — সংযুক্ত ফাইল; Spam — unwanted bulk mail — স্প্যাম; Phishing — fake message stealing information — ফিশিং।
- **Detailed Explanation:** An e-mail address has a user name, the @ sign, and a domain, for example student123@example.com (fictional practice). A good e-mail has a clear subject, polite greeting, short body and a sign-off. Attachments send documents or photos with the message. Spam and phishing messages try to trick us into clicking links or giving passwords, PINs or OTP codes; banks and offices never ask for these by e-mail or message. Social networking and messaging apps also need care: think before posting, respect others of all religions and genders equally, never bully, and keep personal details private.

| Part of e-mail | Good practice |
|---|---|
| Subject | Short and clear |
| Greeting | Polite, respectful |
| Body | One topic, short paragraphs |
| Attachment | Name files clearly, scan before opening others' files |
| Sign-off | Name and class/role if needed |

- **বাংলা সহায়তা:** ই-মেইলে বিষয় স্পষ্ট রাখো, ভদ্র ভাষা ব্যবহার করো। অচেনা লিংকে ক্লিক নয়; পাসওয়ার্ড, PIN, OTP কাউকে দেবে না।
- > **Definition/Formula Box:** Safe mail rule: check sender → read subject → never share password/PIN/OTP → report phishing.
- **Worked Examples:**
  1. Subject "Homework submission, Class 9, Roll 12" (fictional practice) tells the teacher everything before opening.
  2. A message says "Your account will close, send OTP now." This is phishing — delete and inform a guardian/teacher.
  3. Sending a photo of homework: attach the file, mention it in the body, and check the file opened correctly before sending.
- **svg-spec:** Symbolic envelope icon with @ sign and a shield beside it; no faces.
- **Safe Practical Task:** Draft (do not send) a polite e-mail to a teacher asking about a missed class; show it to the teacher on paper first.
- **⚠ Common Mistakes:** Sharing OTP with anyone; opening attachments from unknown senders; writing rude or unclear messages; using the same weak password everywhere.
- **Try Yourself:** A message asks for your OTP to "verify" your account. What do you do? **Answer:** Do not share it; it is a trick — inform a guardian/teacher.

### Lesson 5: Online Services — E-learning, E-governance, E-commerce
- **Objective:** Describe major online services and their benefits and limits.
- **Key Words:** E-learning — learning using digital resources — ই-লার্নিং; E-governance — government services online — ই-গভর্ন্যান্স; E-commerce — buying and selling online — ই-কমার্স; E-medicine — health advice/services online — ই-মেডিসিন; Digital service — service delivered through ICT — ডিজিটাল সেবা।
- **Detailed Explanation:** Online services save time and travel. E-learning lets students watch lessons, read e-books and practise quizzes from home. E-governance provides services such as forms, results, certificates and information through government websites and union digital centres. E-commerce lets people order goods and pay through mobile banking or cash on delivery; buyers must check seller reputation and never share PIN/OTP. E-medicine can give first advice and appointments, but serious illness still needs a doctor in person. Blogging and online news spread information quickly, so verifying facts before sharing is a duty.

| Service | Example use (fictional practice) | Caution |
|---|---|---|
| E-learning | Watching a recorded maths lesson | Check source quality |
| E-governance | Downloading an application form | Use official .gov.bd site |
| E-commerce | Ordering a book online | Verify seller, guard PIN/OTP |
| E-medicine | Booking a doctor's appointment | Emergency → hospital directly |
| Online banking | Checking balance | Never share PIN/OTP |

- **বাংলা সহায়তা:** অনলাইন সেবায় সময় ও যাতায়াত বাঁচে। তবে সরকারি কাজে অফিসিয়াল ওয়েবসাইট, কেনাকাটায় বিশ্বস্ত বিক্রেতা যাচাই করতে হবে।
- > **Definition/Formula Box:** Online service = information/service through ICT + verification + safety (no password/PIN/OTP sharing).
- **Worked Examples:**
  1. A student (fictional practice) missed class and watches the recorded lesson at home — e-learning.
  2. A farmer checks a government form on an official .gov.bd website instead of travelling to the district town — e-governance.
  3. A buyer orders shoes online, checks reviews, and pays cash on delivery without sharing any code — safe e-commerce.
- **svg-spec:** Symbolic icons in a row: book, government building, shopping cart, medical cross, each in a circle; no faces.
- **Safe Practical Task:** Make a list of three online services your family uses and one safety rule for each; do not write any password or PIN in the list.
- **⚠ Common Mistakes:** Trusting fake "government" pages with wrong domain spelling; paying advance money to unknown sellers; sharing unverified news.
- **Try Yourself:** Which service delivers government forms and information online? **Answer:** E-governance.

### Lesson 6: Types of Websites and Introduction to Web Design
- **Objective:** Classify websites and understand basic web page building with HTML.
- **Key Words:** Static website — fixed pages, same for all visitors — স্ট্যাটিক ওয়েবসাইট; Dynamic website — pages generated from data — ডায়নামিক ওয়েবসাইট; HTML — language structuring web pages — এইচটিএমএল; Tag — HTML instruction in angle brackets — ট্যাগ; Hosting — storing website files on a server — হোস্টিং।
- **Detailed Explanation:** Websites may be personal, educational, commercial, government, news or social. A static website shows fixed pages; a dynamic website builds pages from a database, so content changes with user input, like search results. Web pages are structured with HTML tags: headings, paragraphs, links, images and lists. A simple page has a head section (title and information) and a body section (visible content). To publish, files are uploaded to a hosting server and linked to a domain name. Good design keeps text readable, works on mobile, loads fast, and respects all visitors.

| Feature | Static website | Dynamic website |
|---|---|---|
| Content | Fixed | Changes from database/input |
| Example (fictional practice) | School notice page | Online result search |
| Updating | Edit files manually | Update database |
| Speed/cost | Simple, cheap | More complex |

- **বাংলা সহায়তা:** স্ট্যাটিক সাইটের পৃষ্ঠা স্থির; ডায়নামিক সাইট ডেটাবেস থেকে পৃষ্ঠা তৈরি করে। HTML ট্যাগ দিয়ে পৃষ্ঠার কাঠামো সাজানো হয়।
- > **Definition/Formula Box:** Web page = HTML structure (head + body) + content; publishing = domain + hosting + files.
- **Worked Examples:**
  1. `<h1>My School</h1>` makes a big heading "My School" (fictional practice).
  2. `<a href="notice.html">Notice</a>` creates a clickable link labelled Notice.
  3. A result-search page that shows different data for each roll number is dynamic.
- **svg-spec:** Symbolic browser window outline containing heading bar, text lines and an image rectangle; no faces.
- **Safe Practical Task:** On paper, sketch a home page for a fictional school club with heading, three links and one image box; label each part.
- **⚠ Common Mistakes:** Forgetting to close HTML tags; using huge images that slow the page; copying others' text/photos without permission.
- **Try Yourself:** Which tag creates a hyperlink? **Answer:** The `<a>` tag with href.

### Chapter Summary
The Internet is a worldwide network of networks. Modems, routers and ISPs connect us; IP addresses and domain names (translated by DNS) locate devices and websites; URLs address pages. Browsers display pages, search engines find them, and hyperlinks join them into a web. E-mail and messaging need politeness and safety — never share password, PIN or OTP. E-learning, e-governance, e-commerce and e-medicine bring services home, but verification matters. Websites are static or dynamic and are built with HTML, then published through hosting and a domain.

### Revision
- Connection chain: device → modem/ONU → router → ISP → Internet.
- DNS translates domain names to IP addresses; URL = protocol + domain + path.
- Browser ≠ search engine; website ≠ single web page.
- Safety first: check sender/domain, guard password/PIN/OTP, verify news.
- Static = fixed pages; dynamic = database-driven pages; HTML tags structure content.

### Key Terms
Internet, network, ISP, modem, router, IP address, domain name, DNS, URL, server, website, web page, browser, search engine, hyperlink, e-mail, attachment, spam, phishing, e-learning, e-governance, e-commerce, e-medicine, static website, dynamic website, HTML, tag, hosting.

### Exam Tips
- Define terms in one clear sentence, then give one example.
- In comparison questions (static vs dynamic, browser vs search engine) use a small table.
- For safety questions, always mention password/PIN/OTP protection.
- Write URL parts labelled; examiners award marks for each correct part.
- Use fictional-practice style examples; never write real personal data in answers.


### Practice Exercises (অনুশীলনী)
1. Define the Internet in your own words and draw the home connection chain.
2. Differentiate between a modem and a router with one example each.
3. Write a fictional URL and label its protocol, domain and path.
4. Explain how DNS helps us open a website by name.
5. Compare a browser and a search engine in a table.
6. Draft a polite e-mail to your class teacher about a science fair (fictional practice).
7. List five safety rules for using e-mail and messaging apps.
8. Give two examples each of e-learning and e-governance from daily life.
9. Classify these as static or dynamic: school notice page; online result search; personal blog page; train ticket booking.
10. Write HTML for a heading, a paragraph and a link for a fictional club page.

### MCQ
1. What is the Internet? a) One big computer b) A worldwide network of networks c) A single website d) A type of modem **Answer: b** — Many networks join together to form the Internet.
2. Which organisation provides Internet access to homes? a) DNS b) Browser c) ISP d) Server room **Answer: c** — An Internet Service Provider sells and maintains access.
3. Which device shares one connection among many home devices? a) Router b) Printer c) Scanner d) Speaker **Answer: a** — The router distributes the connection, often by Wi-Fi.
4. What does DNS do? a) Sends e-mail b) Stores photos c) Blocks spam d) Translates domain names to IP addresses **Answer: d** — DNS works like a phone book for names.
5. In https://www.myschool.edu.bd/notice (fictional practice), the path is— a) https b) /notice c) www d) .bd **Answer: b** — The path points to the specific page.
6. A domain ending .gov.bd usually indicates— a) A Bangladesh government site b) A game site c) A personal blog d) A foreign shop **Answer: a** — .gov means government and .bd means Bangladesh.
7. Which software displays web pages? a) Spreadsheet b) Antivirus c) Web browser d) Word processor **Answer: c** — Browsers request and show pages.
8. A search engine mainly— a) Repairs computers b) Finds pages by keywords c) Sends money d) Prints documents **Answer: b** — It searches its index for matching pages.
9. A website is— a) One photo b) One e-mail c) One cable d) A collection of related web pages **Answer: d** — Many linked pages form a website.
10. A fake message asking for your OTP is an example of— a) Phishing b) E-learning c) Hosting d) Blogging **Answer: a** — Phishing tricks users into giving secret information.
11. Which should never be shared with anyone? a) School name b) Favourite subject c) Password, PIN and OTP d) Class routine **Answer: c** — Secret codes must stay private always.
12. Downloading a government form from an official website is— a) E-commerce b) Spam c) Gaming d) E-governance **Answer: d** — Government services online are e-governance.
13. Buying a book from an online shop is— a) E-medicine b) E-commerce c) E-learning d) Phishing **Answer: b** — Online buying and selling is e-commerce.
14. A website whose pages are fixed for all visitors is— a) Static b) Dynamic c) Social d) Search engine **Answer: a** — Static pages do not change with input.
15. Which HTML tag creates a hyperlink? a) `<p>` b) `<h1>` c) `<a>` d) `<br>` **Answer: c** — The anchor tag with href makes links.

### Short Questions
1. **What is bandwidth?** It describes how much data can move through a connection per second, often measured in Mbps.
2. **Why do we need both IP addresses and domain names?** Computers route data by numeric IP addresses; domain names are easier for humans to remember, and DNS connects the two.
3. **What is a hyperlink?** A clickable word or image that jumps to another page or resource.
4. **Write two rules for a good e-mail.** Clear subject line; polite greeting and short, respectful body.
5. **What is spam?** Unwanted bulk messages, often advertisements or tricks, sent to many people.
6. **Give two benefits of e-learning.** Learning from home at one's own pace; access to recorded lessons and e-books anytime.
7. **What is hosting?** Storing website files on a server so visitors can access them through a domain name.
8. **How can you check if online news is true?** Check the publisher, date and domain spelling, and compare with trusted official sources before sharing.

### Creative Questions
1. **Stem:** Rina's family (fictional practice) took a fibre Internet line. One laptop and three phones need to use it together, and her younger brother wants to watch recorded class lessons.
   - a) What is an ISP? **Answer:** An Internet Service Provider — the company that sells and maintains Internet access.
   - b) Why does the family need a router? **Answer:** One line must be shared among four devices; the router distributes it, mainly by Wi-Fi, and gives each device a local address.
   - c) Explain how Rina opens her school website by typing its name. **Answer:** The browser asks DNS to translate the domain name into the server's IP address, then requests the page from that server and displays it.
   - d) Analyse the benefits and precautions of the brother's online lessons. **Answer:** Benefits: learning at home, replaying difficult parts, saving travel time. Precautions: use trusted sources, limit screen time, never share password/PIN/OTP, and ask guardians before downloading anything.

2. **Stem:** Tanvir (fictional practice) received a message: "Your mobile banking account will be closed. Send your PIN and OTP now." He also saw a post claiming tomorrow is a holiday, from an unknown page.
   - a) What is phishing? **Answer:** A fake message or site that tricks people into revealing secret information such as passwords, PINs or OTPs.
   - b) Why must Tanvir not reply with the codes? **Answer:** Banks never ask for PIN/OTP; giving them lets criminals take money from the account.
   - c) How should he verify the holiday news? **Answer:** Check the official education/government website (.gov.bd), look at the date and publisher, and compare with another trusted source.
   - d) Evaluate safe behaviour for messaging and social media. **Answer:** Check sender identity, never share secret codes or personal details, think before posting, respect everyone equally, avoid bullying, report fake accounts, and inform guardians/teachers about suspicious messages.

3. **Stem:** A school club (fictional practice) wants a website with a fixed notice page and a member search where typing a roll number shows member details from a database.
   - a) What is a web page? **Answer:** A single document on the web, displayed by a browser, containing text, images and links.
   - b) Why is the notice page static? **Answer:** Its content is fixed and the same for every visitor until someone edits the file.
   - c) Explain why the member search must be dynamic. **Answer:** The result changes with each roll number typed, so the page is generated from database records at request time.
   - d) Design the publishing plan for the club site. **Answer:** Build pages with HTML (headings, paragraphs, links), choose a clear domain name, upload files to a hosting server, test on mobile and computer, keep text readable, use only permitted photos/text, and update notices regularly.
