# Class 9-10 — Information and Communication Technology (English Version)
## Chapter 5: Multimedia and Graphics

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি Megamind-এর জন্য সম্পাদকীয়ভাবে তৈরি original পাঠ, মূল বইয়ের হুবহু কপি নয়। সূত্র: PBS guide 2026 + bcsjobguide + rehmanahmad-এ 6 chapters-এর নাম/ক্রম মিলেছে, ছাপা পৃষ্ঠা সরাসরি যাচাই হয়নি — unverified। এটি BV-এর অনুবাদ-কপি নয়; সব উদাহরণ ও সংখ্যা নিজের বানানো, কাল্পনিক practice হিসেবে চিহ্নিত। Status: qc, verified নয়।

### Chapter Introduction (English)
Multimedia combines text, images, audio, video and animation to communicate an idea more clearly than words alone. In this chapter we study the elements of multimedia, how digital images are formed, colour models, file formats, sound and video basics, simple graphics editing, and how to create and share media legally, safely and respectfully for everyone.

### Learning Outcomes
1. Define multimedia and identify its five main elements with examples.
2. Distinguish raster (bitmap) and vector graphics and choose between them.
3. Explain pixels, resolution, colour depth and common colour models.
4. Compare common image, audio and video file formats and compression.
5. Describe basic graphics editing: crop, resize, layers, text and export.
6. Explain animation, frame rate and simple presentation/media design principles.
7. Apply copyright, licence and attribution rules when using media.
8. Create a safe, respectful multimedia product and check it before sharing.

### Lesson 1: What Is Multimedia?
- **Objective:** Define multimedia and classify its elements in real-life products.
- **Key Words:** Multimedia — combination of media types — মাল্টিমিডিয়া; Text — written words — পাঠ্য/লেখা; Animation — moving drawings/images — অ্যানিমেশন; Interactive — user can respond/control — মিথস্ক্রিয়; Element — a basic part — উপাদান।
- **Detailed Explanation:** Multimedia means presenting information using more than one medium together. A school science presentation may contain a title (text), a diagram (graphics/image), narration (audio), a short experiment clip (video) and a moving model (animation). If the learner can click, answer a quiz or choose a path, it is interactive multimedia. Good multimedia is not "more decoration"; each element must help understanding. Too many colours, sounds or movements distract the audience.

| Element | Example | Main use |
|---|---|---|
| Text | Heading, caption | Names, instructions |
| Graphics/Image | Photo, diagram, icon | Shows shape/place |
| Audio | Voice, music, sound effect | Explains, creates mood |
| Video | Recorded moving scene | Shows real process |
| Animation | Drawn/model movement | Shows invisible/slow process |

- **বাংলা সহায়তা:** লেখা, ছবি, শব্দ, ভিডিও ও অ্যানিমেশন একসঙ্গে ব্যবহারই মাল্টিমিডিয়া। প্রতিটি উপাদান যেন বোঝাতে সাহায্য করে, শুধু সাজানো নয়।
- > **Definition/Formula Box:** Multimedia = Text + Graphics + Audio + Video + Animation (used purposefully, often interactively).
- **Worked Examples:** *(কাল্পনিক practice)*
  1. A weather app shows a map, temperature text and a rain sound. **Answer:** Graphics + text + audio — multimedia.
  2. A printed paragraph only. **Answer:** Single medium (text), not multimedia.
  3. A quiz app with pictures, voice question and clickable answers. **Answer:** Interactive multimedia.
- **svg-spec:** Five labelled circles (Text, Image, Audio, Video, Animation) around a central screen rectangle; symbolic icons only, no human faces.
- **Safe Practical Task:** List the elements in one educational app/poster you know; do not download or share anyone's private media.
- **⚠ Common Mistakes:** Calling any single photo "multimedia"; adding loud music over narration so words cannot be heard.
- **Try Yourself:** Name two elements in a video lesson. **Answer:** Video and audio (also text/graphics may be present).

### Lesson 2: Raster and Vector Graphics
- **Objective:** Compare bitmap and vector images and select the right type for a task.
- **Key Words:** Pixel — smallest picture dot — পিক্সেল; Raster/Bitmap — image made of pixels — রাস্টার/বিটম্যাপ; Vector — image made of paths/equations — ভেক্টর; Resolution — pixel count/detail — রেজোলিউশন; Scale — enlarge/reduce — আকার বদলানো।
- **Detailed Explanation:** A raster image is a grid of pixels, each with a colour. Photographs are raster. Enlarging a small raster image makes it blocky (pixelated). A vector image stores shapes as points, lines and curves described mathematically, so a logo or icon can be scaled to a banner without losing sharpness. Vector is poor for realistic photographs with millions of colour shades.

| Feature | Raster | Vector |
|---|---|---|
| Made of | Pixels | Paths/curves |
| Best for | Photos | Logo, icon, diagram |
| Enlarging | May pixelate | Stays sharp |
| Common formats | JPG, PNG, GIF | SVG, AI, EPS (examples) |
| Editing | Pixel editing | Shape/node editing |

- **বাংলা সহায়তা:** ছবি পিক্সেলের গ্রিড হলে রাস্টার; গাণিতিক রেখা/আকৃতি হলে ভেক্টর। লোগো বড় করতে ভেক্টর ভালো, ফটোর জন্য রাস্টার।
- > **Definition/Formula Box:** Total pixels = width (px) × height (px). Example: 800 × 600 = 480,000 pixels.
- **Worked Examples:** *(কাল্পনিক practice)*
  1. A 1200 × 900 image has how many pixels? **Answer:** 1200×900 = 1,080,000 pixels.
  2. School logo for a large banner — raster or vector? **Answer:** Vector, scales without pixelation.
  3. A camera photo of a river — type? **Answer:** Raster.
- **svg-spec:** Left: grid of coloured squares zoomed; right: smooth circle path with anchor points; symbolic diagram, no faces.
- **Safe Practical Task:** Zoom a sample icon and a sample photo on screen (provided practice files) and note which becomes blocky.
- **⚠ Common Mistakes:** Stretching a tiny photo to poster size; saving a logo only as a small JPG and expecting sharp print.
- **Try Yourself:** 640 × 480 = ? pixels. **Answer:** 307,200 pixels.

### Lesson 3: Colour, Resolution and Image Quality
- **Objective:** Explain RGB/CMYK, colour depth and the effect of resolution on quality and file size.
- **Key Words:** RGB — red-green-blue light model — আরজিবি; CMYK — cyan-magenta-yellow-black print model — সিএমওয়াইকে; Colour depth — bits per pixel — রঙের গভীরতা; DPI/PPI — dots/pixels per inch — প্রতি ইঞ্চিতে বিন্দু/পিক্সেল; Contrast — difference between light and dark — বৈসাদৃশ্য।
- **Detailed Explanation:** Screens mix red, green and blue light (RGB); each channel commonly ranges 0–255, so pure red is (255,0,0) and white is (255,255,255). Printing uses CMYK inks on paper. Higher resolution gives more detail but larger files and slower loading. Colour depth decides how many colours each pixel can show: 8-bit gives 2⁸=256 colours; 24-bit gives 2²⁴≈16.7 million colours. Readable design needs strong contrast between text and background, which also helps learners with low vision.

| Item | Screen | Print |
|---|---|---|
| Colour model | RGB | CMYK |
| Typical concern | File size, loading | Ink, paper size |
| White | All light on | Paper shows through |
| Black | No light | Black ink (K) |

- **বাংলা সহায়তা:** পর্দায় RGB আলো, ছাপায় CMYK কালি। রেজোলিউশন বাড়লে মান বাড়ে, ফাইলও বড় হয়। লেখা পড়তে contrast জরুরি।
- > **Definition/Formula Box:** Number of colours = 2^(colour depth in bits). 24-bit → 2²⁴ = 16,777,216 colours.
- **Worked Examples:** *(কাল্পনিক practice)*
  1. RGB (0,255,0) is which colour? **Answer:** Pure green.
  2. How many colours in 4-bit depth? **Answer:** 2⁴ = 16 colours.
  3. A poster will be printed; which model? **Answer:** CMYK.
- **svg-spec:** Three overlapping RGB circles and four CMYK ink dots beside a printer rectangle; symbolic, no faces.
- **Safe Practical Task:** Check a practice poster: is the text readable from a distance? Suggest one contrast improvement.
- **⚠ Common Mistakes:** Designing print work only in RGB and expecting identical colours; pale yellow text on white background.
- **Try Yourself:** RGB (255,255,255) = ? **Answer:** White.

### Lesson 4: File Formats and Compression
- **Objective:** Choose suitable image, audio and video formats and explain lossy/lossless compression.
- **Key Words:** Format — file type/structure — ফরম্যাট; Compression — reducing file size — সংকোচন; Lossy — some data discarded — ক্ষতিসহ সংকোচন; Lossless — no data lost — ক্ষতিহীন সংকোচন; Extension — letters after dot in file name — এক্সটেনশন।
- **Detailed Explanation:** JPG suits photographs and uses lossy compression (smaller file, slight quality loss). PNG supports transparency and lossless compression, good for logos/screenshots. GIF supports simple animation and limited colours. SVG is vector for web icons/diagrams. For audio, MP3 is compressed and small; WAV is usually larger and higher quality. MP4 is a common video container. Choosing format balances quality, size, transparency/animation needs and device support. Repeatedly re-saving a JPG loses quality each time, so keep an original master copy.

| Need | Suitable format | Reason |
|---|---|---|
| Photograph on web | JPG | Small, good colour |
| Logo with transparent background | PNG / SVG | Transparency / scaling |
| Simple moving sticker | GIF | Short animation |
| Voice recording (small) | MP3 | Compressed audio |
| Video lesson | MP4 | Widely supported |

- **বাংলা সহায়তা:** ফটোতে JPG, স্বচ্ছ লোগোতে PNG/SVG, ছোট অ্যানিমেশনে GIF, অডিওতে MP3, ভিডিওতে MP4 সাধারণ পছন্দ। Lossy-তে কিছু তথ্য হারায়।
- > **Definition/Formula Box:** Compression ratio = original size ÷ compressed size. Example: 8 MB → 2 MB = 4:1.
- **Worked Examples:** *(কাল্পনিক practice)*
  1. 12 MB image compressed to 3 MB: ratio? **Answer:** 12÷3 = 4:1.
  2. Transparent school emblem for a slide: format? **Answer:** PNG (or SVG).
  3. Why keep the original photo before JPG edits? **Answer:** Re-saving JPG repeatedly reduces quality.
- **svg-spec:** Funnel diagram: large file box → compression → smaller file box with JPG/PNG/MP3/MP4 labels; symbolic.
- **Safe Practical Task:** Compare sizes of provided practice files in different formats; do not upload personal files anywhere.
- **⚠ Common Mistakes:** Using JPG when transparency is needed; sending a huge uncompressed video when a smaller MP4 would do.
- **Try Yourself:** Is MP3 lossy or lossless? **Answer:** Lossy.

### Lesson 5: Graphics Editing, Animation and Presentation Design
- **Objective:** Use basic editing tools and design principles to make a clear media product.
- **Key Words:** Crop — cut edges of image — কেটে ছোট করা; Layer — separate stacked level — স্তর/লেয়ার; Frame — one still image in animation — ফ্রেম; Frame rate (fps) — frames per second — প্রতি সেকেন্ডে ফ্রেম; Alignment — lining up elements — সারিবদ্ধকরণ।
- **Detailed Explanation:** Basic editing includes crop, resize, rotate, brightness/contrast adjustment, adding text, and working in layers so each part can be changed without destroying others. Animation shows frames quickly in sequence; at about 24 fps motion looks smooth (values vary by medium — treat as a general guide, not a fixed rule). Good design uses: one main message per slide/poster, large readable type, aligned elements, limited colours, enough empty space, and images that match the words. Boys and girls, and people of all faiths and backgrounds, must be represented with equal dignity; never use media to mock, bully or exclude anyone.

| Principle | Do | Avoid |
|---|---|---|
| Message | One main idea | Crowded slide |
| Text | Large, high contrast | Tiny pale text |
| Image | Relevant, clear | Distracting decoration |
| Sound | Clear voice, low music | Music louder than voice |
| Layout | Aligned, spaced | Random overlapping |

- **বাংলা সহায়তা:** Crop, resize, layer ও text ঠিকমতো ব্যবহার করো। এক স্লাইডে এক মূল বার্তা, বড় লেখা, পরিষ্কার ছবি — সবার প্রতি সম্মান রেখে।
- > **Definition/Formula Box:** Frames needed ≈ duration (seconds) × fps. Example: 5 s × 24 fps = 120 frames.
- **Worked Examples:** *(কাল্পনিক practice)*
  1. A 4-second animation at 12 fps needs about how many frames? **Answer:** 4×12 = 48 frames.
  2. A poster title overlaps the photo subject's face. Fix? **Answer:** Move/resize text or crop image; keep clear space.
  3. Why edit text on a separate layer? **Answer:** It can be corrected without damaging the image below.
- **svg-spec:** Stack of three transparent layers (background, image, text) with arrows; symbolic, no human faces.
- **Safe Practical Task:** Make a practice poster on "Save Water" using your own drawing/shapes and one headline; show a teacher before sharing.
- **⚠ Common Mistakes:** Stretching an image out of proportion; putting text over busy areas; using too many fonts.
- **Try Yourself:** 10 s at 24 fps ≈ ? frames. **Answer:** 240 frames.

### Lesson 6: Copyright, Safe Sharing and Creating a Multimedia Product
- **Objective:** Apply copyright/licence rules and a safe workflow to publish multimedia responsibly.
- **Key Words:** Copyright — creator's legal right — কপিরাইট/মেধাস্বত্ব; Licence — permission terms — লাইসেন্স/অনুমতি; Attribution — crediting the creator — কৃতিত্ব দেওয়া; Plagiarism — copying without credit — অন্যের কাজ নিজের বলে চালানো; Privacy — personal information protection — গোপনীয়তা।
- **Detailed Explanation:** A photo, song, video or drawing usually belongs to its creator. Finding it online does not make it free to reuse. Use your own work, public-domain material, or material whose licence allows your use, and give attribution where required. Never remove a watermark to hide ownership. Before sharing: check facts, spelling, sound level, file format/size, and whether any person's private information (address, phone, school ID) or image is shown without permission. Get consent before posting photos of others, especially children. Respect all religions and communities; do not create or forward content that insults, bullies or spreads rumours.

| Situation | Correct action |
|---|---|
| Friend's photo for your poster | Ask permission first |
| Song from the internet for a public video | Check licence; use allowed music |
| Image with creator name | Keep/give attribution as required |
| Personal phone number in a screenshot | Hide it before sharing |
| Uncertain whether reuse is allowed | Do not use; make your own |

- **বাংলা সহায়তা:** অন্যের ছবি/গান অনুমতি ও লাইসেন্স ছাড়া ব্যবহার নয়, কৃতিত্ব দাও। কারো ব্যক্তিগত তথ্য বা ছবি অনুমতি ছাড়া শেয়ার করো না।
- > **Definition/Formula Box:** Safe sharing check = Own/licensed? + Consent? + No private data? + Facts checked? + Respectful? → then share.
- **Worked Examples:** *(কাল্পনিক practice)*
  1. You download a cartoon and sell it on a T-shirt. Problem? **Answer:** Likely copyright violation without a commercial licence.
  2. A free-to-use image asks for credit "Photo: A. Rahman (practice name)". Action? **Answer:** Include that attribution.
  3. A class photo includes a student whose guardian said no to posting. Action? **Answer:** Do not post that photo, or crop/blur only if fully safe and permitted — safest is not to post.
- **svg-spec:** Checklist shield with tick boxes labelled Licence, Consent, Privacy, Respect; symbolic, no faces.
- **Safe Practical Task:** Write credits for a practice poster listing every image/sound source and its licence.
- **⚠ Common Mistakes:** "It was on the internet, so it is free"; forwarding edited images that harm someone's dignity.
- **Try Yourself:** What is attribution? **Answer:** Crediting the original creator as required.

### Chapter Summary + Revision + Key Terms + Exam Tips
**Summary:** Multimedia purposefully combines text, graphics, audio, video and animation. Raster images are pixels (photos); vector images are paths (logos). Screens use RGB, print uses CMYK. Format choice balances quality, size and features; lossy compression discards data. Layers, alignment, contrast and one clear message make design readable. Copyright, consent, privacy and respect govern safe sharing.
**Revision:** Classify 5 products by element; compute pixels and colours (2ⁿ); choose formats for 5 needs; run the safe-sharing check on a practice poster.
**Key Terms:** multimedia মাল্টিমিডিয়া, pixel পিক্সেল, raster রাস্টার, vector ভেক্টর, resolution রেজোলিউশন, compression সংকোচন, layer লেয়ার, copyright কপিরাইট, attribution কৃতিত্ব।
**Exam Tips:** Give an example with every definition; in comparison questions use a table; show calculations (pixels, 2ⁿ, frames) step by step; for scenario questions mention licence, consent and privacy explicitly.

### Practice Exercises (অনুশীলনী)
*(কাল্পনিক practice — নিজের বানানো উদাহরণ)*
1. List the five multimedia elements with one example each. **Answer:** Text, graphics, audio, video, animation (examples as in Lesson 1).
2. A 1600 × 1200 image has how many pixels? **Answer:** 1,920,000 pixels.
3. Why does a vector logo stay sharp when enlarged? **Answer:** It is stored as mathematical paths, redrawn at any size.
4. Write RGB values for pure blue and black. **Answer:** Blue (0,0,255); black (0,0,0).
5. How many colours does 8-bit depth give? **Answer:** 256.
6. Choose formats: photo, transparent logo, short animation, song, video lesson. **Answer:** JPG, PNG/SVG, GIF, MP3, MP4.
7. A 20 MB file compresses to 5 MB. Ratio? **Answer:** 4:1.
8. A 6-second animation at 24 fps needs about how many frames? **Answer:** 144 frames.
9. Name three design rules for a readable poster. **Answer:** One message, large high-contrast text, alignment/space (any three valid).
10. Your friend sends a song for your public video. What must you check? **Answer:** Copyright/licence and permission for public use; credit if required.

### MCQ
1. Which set lists multimedia elements? a) Only text b) Text, graphics, audio, video, animation c) Only video d) Keyboard, mouse, monitor, printer **Answer: b** — These five media combine in multimedia.
2. A photograph is normally which type? a) Raster b) Vector c) Audio d) Animation **Answer: a** — Photos are grids of pixels.
3. Which image scales without pixelation? a) Small JPG b) GIF photo c) Vector logo d) Blurred PNG **Answer: c** — Vector paths redraw sharply at any size.
4. Pure red in RGB is: a) (0,255,0) b) (0,0,255) c) (255,255,255) d) (255,0,0) **Answer: d** — Red channel full, others zero.
5. Printing mainly uses which colour model? a) CMYK b) RGB c) HSV only d) Grayscale only **Answer: a** — CMYK inks are used on paper.
6. 24-bit colour depth gives about: a) 24 colours b) 16.7 million colours c) 256 colours d) 2,400 colours **Answer: b** — 2²⁴ = 16,777,216.
7. Which format supports transparency and lossless compression? a) JPG b) MP3 c) PNG d) TXT **Answer: c** — PNG keeps transparency without data loss.
8. MP3 compression is: a) Lossless b) Vector c) Uncompressed d) Lossy **Answer: d** — MP3 discards some audio data to shrink size.
9. A 1000 × 500 image contains: a) 500,000 pixels b) 1,500 pixels c) 50,000 pixels d) 5,000,000 pixels **Answer: a** — 1000×500 = 500,000.
10. Editing text on a separate layer helps because: a) File becomes video b) Text can change without harming the image c) Colours disappear d) Resolution doubles **Answer: b** — Layers keep parts independent.
11. At 24 fps, a 3-second animation needs about: a) 8 frames b) 27 frames c) 72 frames d) 240 frames **Answer: c** — 3×24 = 72.
12. Finding an image online means: a) It is always free b) You own it c) Watermark may be removed d) You must still check its licence **Answer: d** — Online availability is not permission.
13. Attribution means: a) Crediting the creator b) Copying silently c) Selling the work d) Hiding the source **Answer: a** — Attribution gives required credit.
14. Best poster text practice is: a) Tiny pale letters b) Large, high-contrast letters c) Text over busy photo areas d) Ten fonts together **Answer: b** — Readability needs size and contrast.
15. Before posting a class photo you should: a) Add everyone's phone numbers b) Ignore consent c) Check permission and privacy d) Remove all credits **Answer: c** — Consent and privacy must be checked first.
*Distribution: a=4, b=4, c=4, d=3.*

### Short Questions
1. Define multimedia. **Answer:** Purposeful combination of text, graphics, audio, video and/or animation to communicate.
2. Raster vs vector — one difference. **Answer:** Raster is pixels and may pixelate; vector is paths and scales sharply.
3. What is a pixel? **Answer:** The smallest dot of colour in a raster image.
4. Why is PNG preferred for a transparent logo? **Answer:** It supports transparency with lossless quality.
5. Lossy vs lossless compression. **Answer:** Lossy discards some data; lossless keeps all data.
6. What is frame rate? **Answer:** Number of frames shown per second (fps).
7. Why keep layers separate while editing? **Answer:** Each part can be changed without damaging others.
8. State two safe-sharing rules. **Answer:** Use licensed/own media with credit; get consent and hide private information.

### Creative Questions
**Creative 1:** *(কাল্পনিক practice)* Rina and Arif (practice names) make a science slide: a river photo, a heading, narration and a moving water-cycle diagram. The photo is a small JPG stretched across the whole slide and looks blocky.
a) What is multimedia? **Answer:** Combining media such as text, graphics, audio, video and animation to communicate.
b) Identify three elements in their slide. **Answer:** Text (heading), graphics (photo/diagram), audio (narration), animation (moving diagram) — any three.
c) Why does the stretched photo look blocky? **Answer:** It is raster; enlarging few pixels over a large area makes pixels visible (pixelation).
d) Suggest a better design plan. **Answer:** Use a higher-resolution photo at natural size, keep heading large with contrast, lower music under narration, align elements, credit image source and check licence/consent before sharing.

**Creative 2:** *(কাল্পনিক practice)* A school club designs a printed poster and a phone version. They need a sharp emblem, a transparent background for slides, and a small file for messaging.
a) Which colour model suits printing? **Answer:** CMYK.
b) Why make the emblem as vector? **Answer:** It scales from phone to banner without losing sharpness.
c) Which formats suit transparent slide use and small photo sharing? **Answer:** PNG/SVG for transparency; JPG (suitably compressed) for a small photo.
d) The club wants a popular song in their public video. Advise them. **Answer:** Check copyright/licence for public use, use only allowed music, give attribution if required, and avoid insulting or excluding any community; if unsure, create/use licence-free music.

**Creative 3:** *(কাল্পনিক practice)* Tanvir (practice name) edits a 5-second animation at 24 fps, adds text over a busy background, and plans to post a class photo with students' phone numbers visible in a screenshot.
a) How many frames are needed approximately? **Answer:** 5×24 = 120 frames.
b) What is a layer? **Answer:** A separate stacked level of an image/design that can be edited independently.
c) How should the text problem be fixed? **Answer:** Move text to a clear area or add a plain backing, increase size/contrast, align it, and keep one main message.
d) Evaluate the posting plan for safety and respect. **Answer:** Do not post private phone numbers; hide them, obtain consent for the class photo (especially for children), check media licences/credits, and ensure content respects all faiths and treats boys and girls with equal dignity, with no bullying.
