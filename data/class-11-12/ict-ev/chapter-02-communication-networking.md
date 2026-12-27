# Chapter 2: Communication Systems and Networking

**Class:** 11–12 | **Subject:** Information and Communication Technology (English Version) | **Reported textbook pages:** 43–78

> **Status note:** This is original Megamind Educare study material written in our own words, with our own examples and numbers. It is not a copy or translation of any textbook. Page numbers above are as reported to us and are marked **unverified** until checked against a physical copy of the current NCTB English Version book.

---

## Editorial Note

আসসালামু আলাইকুম, dear learner. Welcome to one of the most practical chapters of your ICT course.

Every day you send messages, watch videos, join online classes and use mobile banking. Behind each of these simple actions there is a communication system quietly moving data from one device to another. In this chapter we will open that system up, piece by piece: what data communication really is, how fast a channel can carry data, how data travels through wires and through the air, how mobile networks grew from 1G to 5G, how networks are shaped and connected, and finally how cloud computing lets us use powerful computers that sit far away from us.

We have written the explanations in English, because that is the language of your examination, and added short **Bangla Tips** after each lesson so that a difficult idea can be understood first in your own language and then expressed confidently in English. Read actively: cover the answers of the worked examples, try them yourself, and only then check. And remember one safety rule that runs through the whole chapter — your PIN and OTP are yours alone. No bank, no officer, no "help desk" ever needs them. Whoever asks for them is trying to cheat you.

— Megamind Educare Editorial Team, Kumira, Sitakunda

---

## Introduction

Communication means exchanging information. When machines do this exchanging — a phone sending a photo to another phone, a computer loading a web page from a server, a card machine talking to a bank — we call it **data communication**.

A data communication system has five basic parts: a **message** (the data itself), a **sender**, a **receiver**, a **transmission medium** (the path, wired or wireless), and a **protocol** (the agreed rules of the conversation). If any one part fails, communication fails: a perfect phone with no network signal cannot send anything, and a strong signal is useless if the two devices follow different rules.

Two big questions organise this whole chapter. First, *how* does data travel — in which direction, in what order, through what medium, and at what speed? Second, *how are devices organised* so that many of them can share data sensibly — in small rooms, across a campus, across a city, or across the whole world? By the end of the chapter you will be able to answer both questions, calculate simple transmission times, choose a suitable medium or topology for a given situation, and explain why cloud services have become so popular — and how to use connected services safely.

---

## Learning Outcomes

After studying this chapter, you will be able to:

1. Define data communication and identify its five components in real-life situations.
2. Explain bandwidth and calculate data transmission time correctly, converting between bits and bytes.
3. Distinguish simplex, half-duplex and full-duplex modes, and serial, parallel, synchronous, asynchronous and isochronous transmission methods.
4. Compare wired media — twisted pair, coaxial cable and optical fibre — and select the right one for a given need.
5. Compare wireless media and describe the main features of mobile generations from 1G to 5G.
6. Classify networks as PAN, LAN, MAN and WAN, and compare bus, star, ring, mesh, tree and hybrid topologies.
7. Explain the roles of common network devices such as hub, switch, router, modem, repeater, bridge, gateway and access point.
8. Describe cloud computing and its service models (IaaS, PaaS, SaaS), and apply basic safety rules such as never sharing a PIN or OTP.

---

## Lesson 1: Data Communication and Bandwidth

### Objective
To define data communication, name its components, and calculate how long data takes to travel through a channel of a given bandwidth.

### Key Words

| Word | Meaning (English) | বাংলা অর্থ |
|---|---|---|
| Data communication | Exchange of data between devices through a medium | ডেটা যোগাযোগ |
| Bandwidth | Maximum data-carrying capacity of a channel per second | ব্যান্ডউইথ / ধারণক্ষমতা |
| Protocol | A set of agreed rules for communication | নিয়মকানুন / প্রোটোকল |
| Sender / Receiver | The device that sends / receives the message | প্রেরক / গ্রাহক |
| Transmission medium | The physical path data travels through | সংবহন মাধ্যম |

### Explanation

**What is data communication?** It is the process of transferring data — text, numbers, images, audio or video — from one device to another through a transmission medium, following agreed rules.

| Component | Role | Everyday example |
|---|---|---|
| Message | The data being sent | A photo, a text, a video |
| Sender | Creates and sends the message | Your phone |
| Receiver | Accepts the message | Your friend's phone |
| Transmission medium | The path the data follows | Mobile network, Wi-Fi, cable |
| Protocol | Rules both sides obey | Rules for addressing, error checking, speed |

**Bandwidth** tells us the maximum amount of data a channel can carry in one second. Think of a water pipe: a wider pipe lets more water flow per second. Similarly, a channel with higher bandwidth carries more bits per second. Bandwidth is measured in **bits per second (bps)**, and in practice we use kbps, Mbps and Gbps.

The most common examination trap is mixing up **bits** and **bytes**:

| Unit | Relation |
|---|---|
| 1 byte (B) | = 8 bits (b) |
| 1 kilobit (kb) | = 1,000 bits (approx. in networking) |
| 1 megabit (Mb) | = 1,000 kb |
| 1 megabyte (MB) | = 8 megabits (Mb) |
| 1 gigabyte (GB) | = 1,000 MB (decimal approximation used in these exercises) |

File sizes are usually given in **bytes** (MB, GB), while network speeds are given in **bits** (Mbps). So before any calculation, convert the file size into bits by multiplying by 8.

**Transmission time formula:**

> Time (seconds) = Total data (bits) ÷ Bandwidth (bits per second)

### Bangla Tips
- ব্যান্ডউইথ মানে প্রতি সেকেন্ডে সর্বোচ্চ কত ডেটা যেতে পারে — পানির পাইপ যত মোটা, পানি তত বেশি।
- ফাইলের সাইজ MB/GB-তে (বাইটে), কিন্তু নেটের গতি Mbps-এ (বিটে)। হিসাবের আগে MB-কে ৮ দিয়ে গুণ করে Mb বানাতে হবে — এটাই সবচেয়ে সাধারণ ভুল।
- প্রোটোকল মানে দুই পক্ষের মানা নিয়ম; নিয়ম না মিললে ডেটা পৌঁছালেও বোঝা যাবে না।

### Definition Box
> **Bandwidth:** The maximum rate at which data can be transferred through a communication channel, measured in bits per second (bps).
>
> **Data communication:** The exchange of data between two or more devices through a transmission medium following a set of rules called a protocol.

### Worked Examples

**Example 1.** A student downloads a recorded class of **480 MB** on a connection of **16 Mbps**. How long will the download take in the ideal case?
*Solution:* Convert the file to megabits: 480 MB × 8 = 3,840 Mb. Time = 3,840 ÷ 16 = **240 seconds = 4 minutes**.

**Example 2.** A photo album of **90 MB** is uploaded through a **12 Mbps** connection. Find the ideal upload time.
*Solution:* 90 × 8 = 720 Mb. Time = 720 ÷ 12 = **60 seconds = 1 minute**.

**Example 3.** *(Fictional practice)* A school server must send a **1.5 GB** software package to a lab computer over a **50 Mbps** link. Estimate the time.
*Solution:* 1.5 GB ≈ 1,500 MB = 12,000 Mb. Time = 12,000 ÷ 50 = **240 seconds = 4 minutes**. (Real time is usually longer because of sharing, distance and overhead.)

### Diagram (svg-spec)
```svg-spec
Canvas 900x360, white background. Left: rounded rectangle "SENDER (Phone)" with a simple phone icon (rectangle + small circle, no human face). Right: rounded rectangle "RECEIVER (Laptop)". Between them a wide horizontal arrow labelled "TRANSMISSION MEDIUM" and below it a thinner arrow labelled "PROTOCOL: agreed rules". Above the main arrow, a small envelope/file icon labelled "MESSAGE". A bracket under the arrow labelled "BANDWIDTH = max bits per second". Purple (#6B21A8) and maroon (#7F1D1D) accents, black text, Hind Siliguri / sans-serif font.
```

### Safe Practical Task
On your own phone or computer, open the settings and find your current connection type (Wi-Fi or mobile data) and, if shown, its link speed. Write down one file size from your device (for example a photo in MB) and calculate how long it would ideally take to send at 10 Mbps. Do not share any personal file or password with anyone for this task — observation and calculation only.

### ⚠ Common Mistakes
- Forgetting to multiply MB by 8 before dividing by Mbps.
- Writing "MBps" when the speed is actually "Mbps" — they differ by a factor of 8.
- Thinking higher bandwidth always means instant results; sharing and server speed also matter.

### Try Yourself
1. A 240 MB video is downloaded at 20 Mbps. How long ideally?
   **Answer:** 240 × 8 = 1,920 Mb; 1,920 ÷ 20 = **96 seconds**.
2. Which is faster: 100 Mbps or 12 MBps?
   **Answer:** 12 MBps = 96 Mbps, so **100 Mbps** is slightly faster.
3. Name the five components of data communication.
   **Answer:** Message, sender, receiver, transmission medium, protocol.

---

## Lesson 2: Transmission Modes and Methods

### Objective
To classify communication by direction (simplex, half-duplex, full-duplex) and by the way bits are sent (serial/parallel and synchronous/asynchronous/isochronous).

### Key Words

| Word | Meaning (English) | বাংলা অর্থ |
|---|---|---|
| Simplex | Data flows in one direction only | একমুখী |
| Half-duplex | Both directions, but one at a time | দুইমুখী, একবারে একদিকে |
| Full-duplex | Both directions at the same time | দুইমুখী, একসাথে |
| Serial transmission | Bits sent one after another on one line | ধারাবাহিক / সিরিয়াল |
| Parallel transmission | Several bits sent together on separate lines | সমান্তরাল / প্যারালাল |

### Explanation

**Transmission modes** describe the direction of data flow.

| Mode | Direction | Example | Remember it as |
|---|---|---|---|
| Simplex | One way only | TV/radio broadcast, keyboard to computer | A one-way road |
| Half-duplex | Both ways, one at a time | Walkie-talkie ("over!") | A narrow bridge — one side crosses at a time |
| Full-duplex | Both ways simultaneously | Mobile phone call, video call | A two-way highway |

**Transmission methods** describe how bits are arranged on the channel.

| Method | How it works | Where used | Note |
|---|---|---|---|
| Serial | Bits travel one by one on a single line | USB, network cables, long-distance links | Cheaper, reliable over distance; standard today |
| Parallel | A group of bits (e.g. 8) travels together on separate lines | Old printer ports, inside computers over short paths | Faster per clock tick but costly and suffers skew over distance |

Serial data also needs **synchronisation** — the receiver must know where one character or block ends and the next begins.

| Type | Idea | Typical use |
|---|---|---|
| Asynchronous | Each character sent separately with start and stop bits; gaps allowed | Keyboard typing, simple serial devices |
| Synchronous | Data sent in continuous blocks with a shared clock; no start/stop bit per character | High-speed network links |
| Isochronous | Data sent at a guaranteed regular rate so timing is preserved | Live audio/video streaming, voice calls |

### Bangla Tips
- সিমপ্লেক্স = শুধু একদিকে (টিভি সম্প্রচার); হাফ-ডুপ্লেক্স = দুইদিকে কিন্তু পালা করে (ওয়াকিটকি); ফুল-ডুপ্লেক্স = দুইদিকে একসাথে (মোবাইল কল)।
- সিরিয়াল মানে বিট একটার পর একটা এক লাইনে; প্যারালাল মানে অনেক বিট একসাথে আলাদা লাইনে।
- লাইভ ভিডিও/ভয়েসে সময় ঠিক রাখা জরুরি — তাই isochronous পদ্ধতি।

### Definition Box
> **Full-duplex:** A transmission mode in which data can flow in both directions at the same time.
>
> **Asynchronous transmission:** A method in which each character is sent independently with start and stop bits, so the sender and receiver do not need a continuous shared clock.

### Worked Examples

**Example 1.** Classify: (a) a radio station broadcasting news, (b) two security guards using walkie-talkies, (c) a video call between two friends.
*Solution:* (a) **Simplex** — listeners cannot reply through the radio. (b) **Half-duplex** — one speaks while the other listens. (c) **Full-duplex** — both can speak and hear simultaneously.

**Example 2.** *(Fictional practice)* A parallel link sends 8 bits in one tick of 1 microsecond. A serial link sends 1 bit per tick of the same length. How long does each take to send one byte (8 bits), ignoring overhead?
*Solution:* Parallel: **1 microsecond** (all 8 bits together). Serial: 8 × 1 = **8 microseconds**. In real life serial links use much faster clocks and far fewer wires, which is why they won for long distances.

**Example 3.** In asynchronous transmission, each character of 8 bits is sent with 1 start bit and 1 stop bit. What percentage of the transmitted bits is actual data?
*Solution:* Total bits per character = 8 + 1 + 1 = 10. Data share = 8 ÷ 10 = **80%**; the remaining 20% is overhead.

### Diagram (svg-spec)
```svg-spec
Canvas 900x420, white background, three stacked rows. Row 1: box A -> single arrow -> box B, label "SIMPLEX (one way)". Row 2: box A <-> box B with two arrows, one greyed/dashed, label "HALF-DUPLEX (both ways, one at a time)". Row 3: box A <-> box B with two solid arrows, label "FULL-DUPLEX (both ways together)". Simple geometric boxes only, no human figures or faces. Purple and maroon arrows, black labels.
```

### Safe Practical Task
Observe three communication situations at home today (for example TV, a phone call, a remote control) and classify each as simplex, half-duplex or full-duplex in your notebook with one line of justification each. Observation only — do not record anyone's conversation.

### ⚠ Common Mistakes
- Calling a walkie-talkie full-duplex; it is half-duplex because only one side talks at a time.
- Saying parallel is always better because it sends more bits at once; over long distances serial is cheaper and more reliable.
- Confusing synchronous/asynchronous (timing method) with simplex/duplex (direction).

### Try Yourself
1. A computer mouse sending movement data to a PC is which mode?
   **Answer:** **Simplex** (data flows from mouse to computer).
2. Why does asynchronous transmission need start and stop bits?
   **Answer:** So the receiver can detect where each character begins and ends without a shared continuous clock.
3. Which method suits a live online class voice stream: asynchronous or isochronous?
   **Answer:** **Isochronous**, because regular timing keeps the voice natural.

---

## Lesson 3: Wired Transmission Media

### Objective
To compare twisted pair cable, coaxial cable and optical fibre, and choose a suitable wired medium for a given distance, speed and budget.

### Key Words

| Word | Meaning (English) | বাংলা অর্থ |
|---|---|---|
| Twisted pair | Two insulated copper wires twisted together | প্যাঁচানো জোড়া তার |
| Coaxial cable | Central copper core with shielding layers | কো-অ্যাক্সিয়াল ক্যাবল |
| Optical fibre | Thin glass/plastic strands carrying light pulses | অপটিক্যাল ফাইবার |
| Attenuation | Weakening of a signal as it travels | সিগন্যাল দুর্বল হওয়া |
| EMI | Electromagnetic interference from nearby electrical noise | তড়িৎ-চুম্বকীয় ব্যাঘাত |

### Explanation

In **guided (wired) media**, signals travel along a physical path. The three classic types are:

| Feature | Twisted Pair | Coaxial Cable | Optical Fibre |
|---|---|---|---|
| Signal form | Electrical | Electrical | Light pulses |
| Typical use | LAN cabling (Ethernet), telephone lines | Cable TV, older networks | Internet backbone, long-distance & high-speed links |
| Speed capacity | Moderate to high (category dependent) | Moderate to high | Very high |
| Distance before weakening | Shortest of the three | Medium | Longest |
| Resistance to EMI | Lowest (shielded types are better) | Good, due to shielding | Immune — light is not affected by EMI |
| Cost & handling | Cheapest, flexible, easy to install | Moderate | Costlier, needs careful handling and special connectors |
| Security | Easier to tap | Harder to tap | Very hard to tap without detection |

**How each works, briefly:**
- **Twisted pair:** Wires are twisted so that external noise affects both wires almost equally and cancels out. Unshielded (UTP) is common in LANs; shielded (STP) adds a foil/mesh layer.
- **Coaxial cable:** A central copper conductor is surrounded by insulation, a braided shield and an outer jacket — like layers of a tube ("co-axial" = same axis). The shield protects the signal well.
- **Optical fibre:** Data becomes pulses of light that bounce inside the glass core by total internal reflection. Because light carries far more information and ignores electrical noise, fibre is the backbone of the modern internet. Single-mode fibre suits long distances; multi-mode suits shorter links.

### Bangla Tips
- টুইস্টেড পেয়ার সস্তা ও সহজ — অফিস/বাসার LAN-এ এটাই বেশি।
- ফাইবারে বিদ্যুৎ নয়, আলো যায় — তাই গতি সবচেয়ে বেশি, ব্যাঘাত নেই, দূরত্বও বেশি।
- কো-অ্যাক্সিয়াল মানে মাঝখানে তার, চারদিকে ঢাল (shield) — ক্যাবল টিভিতে দেখা যায়।

### Definition Box
> **Optical fibre:** A transmission medium made of thin strands of glass or plastic that carry data as pulses of light by total internal reflection.
>
> **Attenuation:** The gradual loss of signal strength as it travels through a medium.

### Worked Examples

**Example 1.** A college wants to connect two buildings 800 metres apart with a fast, interference-free link. Which medium and why?
*Solution:* **Optical fibre** — it covers long distances with low attenuation, offers very high bandwidth, and is immune to EMI from power lines between buildings.

**Example 2.** A small office needs to connect 10 computers inside one room on a tight budget. Which medium?
*Solution:* **Twisted pair (UTP Ethernet cable)** — cheapest, flexible, easy to install, and fast enough for a small LAN.

**Example 3.** *(Fictional practice)* Cabling a lab needs 12 cables of 9 m each. Cable costs 40 taka per metre and connectors cost 60 taka per cable. Estimate the total.
*Solution:* Cable length = 12 × 9 = 108 m → 108 × 40 = 4,320 taka. Connectors = 12 × 60 = 720 taka. Total ≈ **5,040 taka**. (Fictional prices for practice only.)

### Diagram (svg-spec)
```svg-spec
Canvas 900x380, white background, three side-by-side cross-section circles. 1) Two small twisted copper circles inside a jacket, label "TWISTED PAIR". 2) Concentric circles: centre dot, insulation ring, braided shield ring, outer jacket, label "COAXIAL". 3) Thin circle with a bright core and a zig-zag light ray inside a horizontal strand sketch below, label "OPTICAL FIBRE (light)". Geometric shapes only, no people. Purple/maroon labels, black outlines.
```

### Safe Practical Task
Look at the cables already connected to a router or computer at home or in your college lab (without unplugging anything). Identify which are likely twisted pair and note any labels printed on the cable jacket. Write two observations. Never pull, bend sharply or disconnect cables that others are using.

### ⚠ Common Mistakes
- Saying fibre carries electrical signals; it carries **light**.
- Choosing fibre for every small job regardless of cost and connector needs.
- Forgetting that twisted pair length limits exist; very long copper runs need repeaters/switches or fibre.

### Try Yourself
1. Which wired medium is immune to electromagnetic interference?
   **Answer:** **Optical fibre**.
2. Why are the wires in twisted pair twisted?
   **Answer:** To reduce interference — noise affects both wires similarly and cancels out.
3. Which medium was traditionally used for cable television distribution?
   **Answer:** **Coaxial cable**.

---

## Lesson 4: Wireless Media and Mobile Generations

### Objective
To compare common wireless media and describe how mobile networks developed from 1G to 5G.

### Key Words

| Word | Meaning (English) | বাংলা অর্থ |
|---|---|---|
| Wireless / unguided media | Data travels through air/space as electromagnetic waves | তারহীন মাধ্যম |
| Infrared | Short-range light-based wireless, needs line of sight | ইনফ্রারেড |
| Bluetooth | Short-range wireless for nearby personal devices | ব্লুটুথ |
| Wi-Fi | Wireless LAN technology for local internet access | ওয়াই-ফাই |
| Satellite communication | Communication relayed through orbiting satellites | উপগ্রহ যোগাযোগ |

### Explanation

In **unguided media** there is no physical cable; electromagnetic waves carry the data through air or space.

| Medium | Range idea | Typical use | Key limit |
|---|---|---|---|
| Infrared | Very short, line of sight | TV remote, old device-to-device transfer | Blocked by walls/objects |
| Bluetooth | Short (personal area) | Headphones, mouse, file sharing nearby | Small range, modest speed |
| Wi-Fi | Room/building area | Home, office and campus wireless LAN | Range limited by walls and interference |
| WiMAX | Wider area (city-scale wireless broadband concept) | Wireless broadband over larger areas | Less commonly deployed than Wi-Fi/mobile data today |
| Radio waves | Long range, pass through obstacles fairly well | Broadcasting, mobile networks | Shared spectrum, interference |
| Microwave | Long distance, line of sight between towers | Linking towers/cities, backhaul | Needs clear line of sight; weather can affect |
| Satellite | Very long, global coverage | Remote areas, ships, weather, broadcasting | Higher delay due to distance; costly |

**Mobile generations** — each generation added capability. (Speeds below are general textbook-level descriptions, not promises for any specific operator or place; real speeds vary. We deliberately avoid invented statistics.)

| Generation | Main character | What users gained |
|---|---|---|
| 1G | Analogue voice only | Mobile voice calls |
| 2G | Digital voice + SMS | Clearer calls, text messages |
| 3G | Mobile internet begins | Web browsing, video calls, apps |
| 4G | Broadband mobile internet (LTE family) | Smooth video streaming, fast downloads |
| 5G | Much higher capacity, very low delay design goals | Dense connections, responsive applications, IoT support |

### Bangla Tips
- ইনফ্রারেডে সরাসরি লাইন লাগে (রিমোট); ব্লুটুথ কাছের ডিভাইসের জন্য; ওয়াই-ফাই বাসা/অফিসের LAN-এর জন্য।
- 1G শুধু ভয়েস, 2G-তে SMS, 3G-তে ইন্টারনেট, 4G-তে দ্রুত ভিডিও, 5G-তে আরও বেশি গতি ও কম বিলম্ব (delay)।
- স্যাটেলাইটে দূরত্ব অনেক বেশি বলে delay বেশি হয় — এটা পরীক্ষায় প্রায়ই আসে।

### Definition Box
> **Wireless communication:** Data transmission through unguided media using electromagnetic waves, without a physical cable between sender and receiver.
>
> **Wi-Fi:** A wireless local area network technology that connects devices to a network and the internet over radio waves within a limited area.

### Worked Examples

**Example 1.** Choose a medium: (a) connecting wireless earbuds to a phone, (b) giving internet to all classrooms in a building, (c) communicating with a ship far from the coast.
*Solution:* (a) **Bluetooth** — short range, personal devices. (b) **Wi-Fi** access points connected to the building network. (c) **Satellite** — no towers exist mid-ocean.

**Example 2.** A student says, "My grandfather's first mobile could only make calls; my phone streams live classes." Which generations are being contrasted, in general terms?
*Solution:* Voice-only analogue service describes **1G**; smooth live video streaming over mobile data is characteristic of **4G** (and beyond).

**Example 3.** *(Fictional practice)* A file of 60 MB is sent over a wireless link that actually delivers 8 Mbps. Estimate the ideal time, and state one reason real time may be longer.
*Solution:* 60 × 8 = 480 Mb; 480 ÷ 8 = **60 seconds**. Real time may be longer because of interference, distance from the access point, or other users sharing the channel.

### Diagram (svg-spec)
```svg-spec
Canvas 900x400, white background. Centre: a simple router icon (box with two antenna lines) labelled "WI-FI". Around it, symbolic device icons only (laptop rectangle, phone rectangle, headphone arc) connected by dashed arcs. Top right: a simple satellite shape (rectangle body + two panel rectangles) with a dashed beam to a small dish icon, label "SATELLITE". Bottom: a timeline 1G -> 2G -> 3G -> 4G -> 5G as five circles. No human faces or figures. Purple/maroon accents.
```

### Safe Practical Task
With a guardian's or teacher's permission, look at the Wi-Fi settings screen of a device and note how many networks are visible and which one you are connected to — **without** trying to join any network that is not yours and without guessing anyone's password. Trying to enter others' networks is unauthorised access and is punishable under law; observation of your own device only.

### ⚠ Common Mistakes
- Saying Bluetooth and Wi-Fi are the same; they differ in range, purpose and speed.
- Claiming 2G was mainly for video streaming; 2G is remembered for digital voice and SMS.
- Ignoring delay: satellite links cover huge distances but signals take noticeable time to travel.

### Try Yourself
1. Which wireless medium needs a clear line of sight and is blocked by walls?
   **Answer:** **Infrared**.
2. Which generation introduced SMS to ordinary users?
   **Answer:** **2G**.
3. Why is microwave used between towers on hills or tall buildings?
   **Answer:** It carries high-capacity signals over long distances but needs line of sight, so towers are placed high with a clear path.

---

## Lesson 5: Network Types, Topologies and Devices

### Objective
To classify networks by size, compare topologies, and explain what common network devices do.

### Key Words

| Word | Meaning (English) | বাংলা অর্থ |
|---|---|---|
| LAN | Local Area Network — small area such as a building | স্থানীয় নেটওয়ার্ক |
| WAN | Wide Area Network — large area, even worldwide | বিস্তৃত নেটওয়ার্ক |
| Topology | The arrangement/layout of devices and links in a network | নেটওয়ার্কের বিন্যাস |
| Router | Device that forwards data between different networks | রাউটার |
| Switch | Device that forwards data to the correct device within a LAN | সুইচ |

### Explanation

**Network types by area:**

| Type | Coverage idea | Example |
|---|---|---|
| PAN (Personal Area Network) | Around one person | Phone + earbuds + smartwatch |
| LAN (Local Area Network) | Room, building or campus | College computer lab |
| MAN (Metropolitan Area Network) | A city | City-wide cable/internet network |
| WAN (Wide Area Network) | Country to worldwide | The internet — the largest WAN |

**Topologies** describe how devices are connected:

| Topology | Layout | Strength | Weakness |
|---|---|---|---|
| Bus | All devices on one main cable | Simple, cheap for tiny networks | Main cable failure stops all; collisions |
| Star | All devices connect to a central switch/hub | Easy to manage; one cable failure affects one device | Central device failure stops the network |
| Ring | Devices form a closed loop | Orderly data flow | One break can disturb the ring (unless dual ring) |
| Mesh | Many interconnections between devices | Very reliable; alternative paths exist | Costly, complex cabling |
| Tree | Star groups joined in a hierarchy | Scalable for campuses | Depends on upper-level links |
| Hybrid | Combination of two or more topologies | Flexible, practical for large networks | Design and management are more complex |

In a full mesh of *n* devices, the number of links needed is **n(n − 1) ÷ 2** — this grows quickly, which is why full mesh is rare for many devices.

**Common network devices:**

| Device | Job in one line |
|---|---|
| NIC (Network Interface Card) | Lets a device connect to a network; has a unique MAC address |
| Hub | Broadcasts incoming data to all ports (old, inefficient) |
| Switch | Sends data only to the intended device in a LAN |
| Router | Connects different networks and chooses paths (e.g. home LAN to internet) |
| Modem | Converts signals between the ISP line and your local network |
| Repeater | Regenerates/strengthens a weakening signal to extend distance |
| Bridge | Connects two LAN segments and filters traffic between them |
| Gateway | Connects networks using different protocols, translating between them |
| Access Point (AP) | Lets wireless devices join a wired network |

### Bangla Tips
- PAN = নিজের আশপাশে, LAN = ভবন/ক্যাম্পাস, MAN = শহর, WAN = দেশ/বিশ্ব; ইন্টারনেট সবচেয়ে বড় WAN।
- স্টার টপোলজিতে মাঝখানে সুইচ; একটা তার নষ্ট হলে শুধু ওই ডিভাইস বন্ধ, কিন্তু সুইচ নষ্ট হলে সব বন্ধ।
- হাব সবাইকে পাঠায়, সুইচ শুধু যার কাছে যাবে তাকে পাঠায় — এই পার্থক্য পরীক্ষায় খুব আসে।
- রাউটার আলাদা নেটওয়ার্ক জোড়ে (বাসা থেকে ইন্টারনেট), মডেম ISP লাইনের সিগন্যাল বদলায়।

### Definition Box
> **Topology:** The physical or logical arrangement of devices and communication links in a network.
>
> **Router:** A network device that forwards data packets between different networks by selecting suitable paths.

### Worked Examples

**Example 1.** Classify: (a) computers in your college lab, (b) a bank's branches across Bangladesh connected together, (c) a phone connected to its earbuds.
*Solution:* (a) **LAN**. (b) **WAN**. (c) **PAN**.

**Example 2.** How many links does a full mesh need for 6 devices? For 8 devices?
*Solution:* Links = n(n − 1) ÷ 2. For 6: 6 × 5 ÷ 2 = **15 links**. For 8: 8 × 7 ÷ 2 = **28 links**. This rapid growth shows why full mesh is expensive.

**Example 3.** *(Fictional practice)* A lab uses star topology with 15 computers and one central switch. One computer's cable is damaged; later the switch fails. What happens each time?
*Solution:* Damaged cable → only that **one computer** loses connection; the other 14 keep working. Switch failure → **all 15** lose network connection, because every path passes through the centre.

### Diagram (svg-spec)
```svg-spec
Canvas 900x420, white background, three panels. Panel 1 "STAR": central circle labelled SWITCH with 5 device squares around it, lines to centre. Panel 2 "BUS": one horizontal thick line with 4 device squares dropping from it. Panel 3 "MESH": 5 circles fully interconnected with lines. Simple geometric shapes only, no people. Purple lines, maroon centre devices, black labels.
```

### Safe Practical Task
Draw the network you use at home or in your lab on paper: modem/router, switch or access point if present, and the devices connected to them. Label each device with its role from the table above. Drawing and labelling only — do not change any settings, cables or passwords.

### ⚠ Common Mistakes
- Calling the internet a LAN; it is a WAN (a network of networks).
- Saying a hub and a switch do the same job; a switch forwards selectively, a hub broadcasts.
- Forgetting the star topology's single point of failure: the central device.

### Try Yourself
1. Which topology is most common in modern office LANs?
   **Answer:** **Star** (with a central switch).
2. A signal weakens over a long cable. Which device regenerates it?
   **Answer:** **Repeater**.
3. How many links in a full mesh of 5 devices?
   **Answer:** 5 × 4 ÷ 2 = **10 links**.

---

## Lesson 6: Cloud Computing and Safe Connected Life

### Objective
To explain cloud computing, its service and deployment models, its benefits and limits, and the safety habits every connected user must follow.

### Key Words

| Word | Meaning (English) | বাংলা অর্থ |
|---|---|---|
| Cloud computing | Using computing services (storage, software, servers) over the internet | ক্লাউড কম্পিউটিং |
| SaaS | Software as a Service — ready software used online | সফটওয়্যার সেবা |
| PaaS | Platform as a Service — platform to build/run apps | প্ল্যাটফর্ম সেবা |
| IaaS | Infrastructure as a Service — virtual servers/storage/network | অবকাঠামো সেবা |
| OTP | One-Time Password sent for verification | একবারের গোপন কোড |

### Explanation

**Cloud computing** means using computing resources — storage, software, servers, databases — delivered over the internet from a provider's data centres, instead of owning and maintaining everything yourself. You use the service; the provider maintains the machines.

**Service models** (from most ready-made to most control):

| Model | You get | Example idea | You manage |
|---|---|---|---|
| SaaS | Finished software in a browser/app | Webmail, online document editors, video-meeting apps | Only your account and data |
| PaaS | A platform with tools to build and run your own applications | App-hosting platforms for developers | Your application and data |
| IaaS | Virtual machines, storage and networking | Renting a virtual server | Operating system, software, data |

**Deployment models:**

| Model | Meaning | Suitable for |
|---|---|---|
| Public cloud | Services shared over the public internet by a provider | Individuals, startups, general use |
| Private cloud | Infrastructure dedicated to one organisation | Banks, government, sensitive data |
| Hybrid cloud | Combination of public and private | Organisations balancing cost and control |
| Community cloud | Shared by organisations with common concerns | Groups of similar institutions |

**Benefits:** access from anywhere with internet, no need to buy powerful hardware, easy scaling up/down, provider handles maintenance and backups, collaboration is simple.
**Limits/risks:** needs a reliable internet connection, ongoing subscription cost, data sits with a provider so privacy and security depend on both provider and user habits, and moving away from a provider can be troublesome.

**Safe connected life — non-negotiable rules:**
- **Never share your PIN or OTP with anyone** — not with a caller claiming to be from a bank, mobile-money service, police or "customer care". Genuine officers never ask for them. Sharing an OTP is like handing over your house key.
- Use strong, different passwords; turn on two-step verification where available.
- Do not click suspicious links in SMS/messages promising prizes or threatening account closure; verify through the official app/number yourself.
- Keep software updated, avoid public Wi-Fi for banking, and log out on shared computers.
- Think before posting personal information publicly.

### Bangla Tips
- ক্লাউড মানে নিজের কম্পিউটারে না রেখে ইন্টারনেটে সার্ভিস নেওয়া — যেমন অনলাইন ড্রাইভে ফাইল রাখা।
- SaaS = তৈরি সফটওয়্যার ব্যবহার, PaaS = অ্যাপ বানানোর প্ল্যাটফর্ম, IaaS = ভার্চুয়াল সার্ভার ভাড়া।
- PIN/OTP কাউকে বলবে না — ব্যাংক বা অফিসার সেজে ফোন করে চাইলেই বুঝবে প্রতারক। OTP মানেই তোমার অনুমতি।

### Definition Box
> **Cloud computing:** The delivery of computing services such as storage, software and servers over the internet on demand, without the user owning the underlying hardware.
>
> **OTP (One-Time Password):** A temporary code sent to verify identity for a single transaction or login; it must never be shared with anyone.

### Worked Examples

**Example 1.** Classify: (a) using webmail in a browser, (b) a developer deploying her app on a managed platform, (c) a company renting virtual servers and installing its own operating system.
*Solution:* (a) **SaaS**. (b) **PaaS**. (c) **IaaS**.

**Example 2.** A caller says, "I am from your mobile-money company. Your account will be closed; tell me the OTP we just sent." What should you do?
*Solution:* **Do not share the OTP.** End the call. A genuine company never asks for PIN/OTP. If worried, contact the company yourself through its official app or helpline number printed on official material.

**Example 3.** *(Fictional practice)* A small coaching centre stores 200 GB of class recordings. Cloud storage in this fictional offer costs 3 taka per GB per month. What is the monthly and yearly cost?
*Solution:* Monthly = 200 × 3 = **600 taka**. Yearly = 600 × 12 = **7,200 taka**. (Fictional prices for practice only; compare with the cost and risk of keeping everything on one local hard disk.)

### Diagram (svg-spec)
```svg-spec
Canvas 900x400, white background. Centre top: a large cloud outline labelled "CLOUD (provider data centres)". Inside/below the cloud, three stacked layers labelled "SaaS - ready software", "PaaS - app platform", "IaaS - virtual servers & storage". Below, symbolic device icons (laptop, phone, tablet rectangles) with dashed lines up to the cloud, label "access over the internet". A small shield icon beside the devices labelled "Never share PIN / OTP". No human faces or figures. Purple cloud outline, maroon shield.
```

### Safe Practical Task
Make a personal safety checklist in your notebook: (1) Is two-step verification on for my main account? (2) Are my passwords different across accounts? (3) Do I know the official helpline number of my mobile-money/bank service from official material? Tick what is done and ask a guardian/teacher for help with the rest. **Never write your actual PIN, OTP or passwords in the notebook or share them with anyone, including for this task.**

### ⚠ Common Mistakes
- Thinking "cloud" means data floats in the sky; it sits in real data centres owned by providers.
- Believing a caller who asks for OTP is genuine because he knows your name or number; that information can leak many ways.
- Using one password everywhere, so one leak opens every account.

### Try Yourself
1. Which service model gives the user the most control: SaaS, PaaS or IaaS?
   **Answer:** **IaaS**.
2. A bank keeps sensitive systems on infrastructure dedicated only to itself. Which deployment model?
   **Answer:** **Private cloud**.
3. State the golden rule about OTP.
   **Answer:** **Never share it with anyone, for any reason.**

---

## Chapter Summary

- **Data communication** needs a message, sender, receiver, transmission medium and protocol.
- **Bandwidth** is the maximum data rate of a channel (bps). Convert MB to Mb (× 8) before calculating time: Time = Data ÷ Bandwidth.
- **Modes:** simplex (one way), half-duplex (both ways, one at a time), full-duplex (both ways together). **Methods:** serial vs parallel; asynchronous (start/stop bits), synchronous (blocks with shared clock), isochronous (guaranteed timing for live media).
- **Wired media:** twisted pair (cheap, LAN), coaxial (shielded, cable TV), optical fibre (light, fastest, longest, EMI-free).
- **Wireless media:** infrared, Bluetooth, Wi-Fi, WiMAX, radio, microwave, satellite — chosen by range, obstacles and delay.
- **Mobile generations:** 1G voice → 2G digital + SMS → 3G mobile internet → 4G broadband streaming → 5G high capacity, low delay.
- **Networks:** PAN < LAN < MAN < WAN in area. **Topologies:** bus, star, ring, mesh, tree, hybrid; full-mesh links = n(n − 1) ÷ 2.
- **Devices:** NIC, hub, switch, router, modem, repeater, bridge, gateway, access point — each with a distinct job.
- **Cloud computing:** SaaS, PaaS, IaaS; public, private, hybrid, community. Benefits need internet and good security habits.
- **Safety:** Never share PIN/OTP. Verify suspicious calls/messages through official channels yourself.

## Revision Notes (one-page mental map)

1. Five components → bandwidth → ×8 conversion → time formula.
2. Direction: simplex / half / full. Arrangement: serial / parallel. Timing: async / sync / isochronous.
3. Copper twisted → shielded coax → light fibre (speed, distance, EMI resistance increase in that order; so does cost).
4. Wireless range ladder: infrared < Bluetooth < Wi-Fi < WiMAX/radio < microwave links < satellite (delay grows with distance).
5. 1G–5G one-line story: voice, SMS, internet, streaming, low-delay capacity.
6. Area ladder PAN–LAN–MAN–WAN; star is the office default; mesh is reliable but link-hungry.
7. Hub broadcasts, switch selects, router joins networks, modem translates line signals, repeater refreshes, gateway translates protocols.
8. Cloud: SaaS ready, PaaS platform, IaaS infrastructure. PIN/OTP never shared.

## Key Terms

Bandwidth, protocol, simplex, half-duplex, full-duplex, serial, parallel, synchronous, asynchronous, isochronous, twisted pair, coaxial cable, optical fibre, attenuation, EMI, infrared, Bluetooth, Wi-Fi, WiMAX, microwave, satellite, PAN, LAN, MAN, WAN, topology, bus, star, ring, mesh, tree, hybrid, NIC, hub, switch, router, modem, repeater, bridge, gateway, access point, cloud computing, SaaS, PaaS, IaaS, public/private/hybrid cloud, OTP.

## Exam Tips

- In every bandwidth calculation, write the unit conversion (MB × 8 = Mb) as a separate line — examiners award marks for the method.
- For "which medium/topology/device" questions, answer with the choice **plus two reasons** tied to distance, speed, cost or reliability in the stem.
- Learn comparison tables (modes, media, topologies, cloud models) — they map directly onto both MCQ and creative questions.
- In creative questions, use the names/details from the stimulus in your answer; generic answers lose marks.
- Never invent statistics. If a speed is needed, use the value given in the question.

---

## Practice Exercises

Solve these in your notebook. Answers are given after each question — try first, then check.

1. A 360 MB file is downloaded at 24 Mbps. Find the ideal time.
   **Answer:** 360 × 8 = 2,880 Mb; 2,880 ÷ 24 = **120 seconds = 2 minutes**.
2. Classify as simplex, half-duplex or full-duplex: (i) FM radio, (ii) walkie-talkie, (iii) mobile call.
   **Answer:** (i) Simplex, (ii) half-duplex, (iii) full-duplex.
3. Which wired medium would you choose to connect two campuses 2 km apart? Give two reasons.
   **Answer:** Optical fibre — long distance with low attenuation, very high bandwidth, immune to EMI (any two).
4. A full mesh has 9 devices. How many links?
   **Answer:** 9 × 8 ÷ 2 = **36 links**.
5. State two differences between a hub and a switch.
   **Answer:** Hub broadcasts to all ports; switch forwards to the intended device only. Switch is more efficient/secure and reduces unnecessary traffic.
6. Which wireless medium suits (i) wireless headphones, (ii) a ship at sea, (iii) a TV remote?
   **Answer:** (i) Bluetooth, (ii) satellite, (iii) infrared.
7. Write one line each on 1G, 2G, 3G, 4G and 5G.
   **Answer:** 1G analogue voice; 2G digital voice + SMS; 3G mobile internet; 4G broadband streaming; 5G high capacity, low delay.
8. A lab's star network stops completely although all computer cables are fine. What is the most likely fault?
   **Answer:** Failure of the central switch/hub.
9. Classify as SaaS/PaaS/IaaS: (i) online document editor, (ii) renting a virtual server, (iii) managed app platform.
   **Answer:** (i) SaaS, (ii) IaaS, (iii) PaaS.
10. A message says: "You won a prize! Send your OTP to claim it." What do you do and why?
    **Answer:** Ignore/delete it and never send the OTP; genuine organisations never ask for OTP, and sharing it gives the fraudster access to your account.

---

## Multiple Choice Questions (MCQ)

Choose the correct answer. Answers with explanations follow each question.

**1.** Bandwidth is measured in —
a) bytes per second only  b) bits per second  c) metres per second  d) characters per page
**Answer: b.** Bandwidth is the maximum data rate of a channel, expressed in bps (kbps, Mbps, Gbps).

**2.** A 120 MB file is transferred over a 16 Mbps link. The ideal time is —
a) 60 seconds  b) 7.5 seconds  c) 120 seconds  d) 960 seconds
**Answer: a.** 120 × 8 = 960 Mb; 960 ÷ 16 = 60 seconds.

**3.** A walkie-talkie conversation is an example of —
a) simplex  b) full-duplex  c) half-duplex  d) parallel transmission
**Answer: c.** Both sides can talk, but only one at a time.

**4.** Which medium is immune to electromagnetic interference?
a) Twisted pair  b) Coaxial cable  c) Radio wave  d) Optical fibre
**Answer: d.** Fibre carries light, not electrical signals, so EMI does not affect it.

**5.** Television broadcasting is —
a) simplex  b) half-duplex  c) full-duplex  d) isochronous
**Answer: a.** Data flows one way, from station to viewers.

**6.** Which device forwards data only to the intended device within a LAN?
a) Hub  b) Switch  c) Repeater  d) Modem
**Answer: b.** A switch selects the destination port; a hub broadcasts to all.

**7.** The internet is best classified as a —
a) PAN  b) LAN  c) WAN  d) MAN only
**Answer: c.** It spans the world, connecting countless networks — the largest WAN.

**8.** Using webmail through a browser is an example of —
a) IaaS  b) PaaS  c) Private cloud only  d) SaaS
**Answer: d.** The software is ready-made and used online: Software as a Service.

**9.** A full mesh network of 7 devices needs how many links?
a) 21  b) 14  c) 28  d) 42
**Answer: a.** 7 × 6 ÷ 2 = 21.

**10.** SMS became a common mobile service with —
a) 1G  b) 2G  c) 4G  d) 5G
**Answer: b.** 2G brought digital voice and text messaging.

**11.** Start and stop bits are used in —
a) synchronous transmission  b) parallel transmission  c) asynchronous transmission  d) full-duplex mode
**Answer: c.** They mark the beginning and end of each character sent independently.

**12.** Which device connects two different networks and selects paths between them?
a) Hub  b) NIC  c) Repeater  d) Router
**Answer: d.** Routers forward packets between networks, e.g. a home LAN and the internet.

**13.** Which wireless medium requires line of sight and is blocked by walls?
a) Infrared  b) Radio wave  c) Satellite  d) Wi-Fi
**Answer: a.** Infrared is short-range and cannot pass through obstacles.

**14.** The main weakness of star topology is —
a) too many links  b) failure of the central device stops the network  c) it cannot use switches  d) data flows one way only
**Answer: b.** Every connection passes through the centre, a single point of failure.

**15.** If a caller asks for your OTP, you should —
a) share it if he knows your name  b) share only half of it  c) never share it and end the call  d) share it after one minute
**Answer: c.** Genuine organisations never ask for PIN/OTP; such a caller is a fraudster.

*(Answer distribution: a = 4, b = 4, c = 4, d = 3.)*

---

## Short Questions

**1. What is data communication? Name its components.**
Data communication is the exchange of data between devices through a transmission medium following agreed rules. Its components are message, sender, receiver, transmission medium and protocol.

**2. Why must MB be converted before using Mbps in calculations?**
File sizes are in bytes (MB) while network speeds are in bits (Mbps), and 1 byte = 8 bits. Without multiplying by 8, the calculated time would be eight times too small.

**3. Distinguish half-duplex and full-duplex with examples.**
Half-duplex allows both directions but one at a time (walkie-talkie); full-duplex allows both directions simultaneously (mobile phone call).

**4. Why is optical fibre preferred for internet backbone links?**
It offers very high bandwidth, low attenuation over long distances, immunity to EMI and better security against tapping.

**5. State two differences between LAN and WAN.**
A LAN covers a small area such as a building and is usually owned by one organisation; a WAN covers a large area such as a country or the world and uses links from service providers.

**6. What does a modem do?**
A modem converts signals between the ISP's line and the local network so that computers can send and receive data over that line.

**7. Mention two benefits and two limitations of cloud computing.**
Benefits: access from anywhere and no need to buy/maintain powerful hardware. Limitations: dependence on internet connectivity and ongoing subscription/privacy concerns with provider-held data.

**8. Why should an OTP never be shared?**
An OTP proves your identity for a transaction. Anyone who obtains it can act as you and take money or control of your account; genuine organisations never ask for it.

---

## Creative Questions

### Creative Question 1
Rahim's college has a computer lab with 20 computers connected through a central switch. One morning, one computer loses its network connection because its cable is damaged, but the other 19 keep working. A week later the central switch fails and the whole lab goes offline. The college now wants to connect a second building 600 metres away with a fast link.

**a)** What is a topology?
**Answer:** A topology is the physical or logical arrangement of devices and communication links in a network.

**b)** Why did only one computer stop working in the first incident?
**Answer:** The lab uses star topology: each computer has its own cable to the central switch. Damage to one cable disconnects only that computer, while the other paths through the switch remain intact.

**c)** Explain the second incident and suggest how its impact could be reduced.
**Answer:** In a star network the central switch is a single point of failure; when it fails, no computer can communicate through it, so all 20 go offline. The impact can be reduced by keeping a spare switch ready, using a more reliable managed switch with backup power (UPS), or designing redundancy — for example a second switch with alternative links (a partial mesh/hybrid design) so traffic can reroute.

**d)** Which medium should connect the second building, and why? Justify with reference to distance and interference.
**Answer:** Optical fibre. At 600 metres, copper twisted pair would suffer serious attenuation and would need intermediate equipment, while fibre carries light with very low loss over such distances, provides very high bandwidth for a whole building's traffic, and is immune to electromagnetic interference from power lines between the buildings. Its higher installation cost is justified for a permanent inter-building backbone link.

### Creative Question 2
Sadia downloads a 600 MB recorded lecture on her 20 Mbps home connection. Later she joins a live online class, speaking and listening at the same time, while her younger brother uses a walkie-talkie toy with his friend, pressing a button to talk and releasing it to listen.

**a)** What is bandwidth?
**Answer:** Bandwidth is the maximum amount of data a communication channel can carry per second, measured in bits per second.

**b)** Calculate Sadia's ideal download time.
**Answer:** 600 MB × 8 = 4,800 Mb. Time = 4,800 ÷ 20 = **240 seconds = 4 minutes** in the ideal case.

**c)** Explain the transmission modes in the live class and the walkie-talkie toy.
**Answer:** In the live class Sadia can speak and hear simultaneously, so it is **full-duplex**. With the walkie-talkie, only one child can talk at a time while the other listens, although both directions are possible — that is **half-duplex**.

**d)** Sadia's real download took much longer than 4 minutes. Analyse possible reasons and suggest improvements.
**Answer:** The 4-minute figure assumes the full 20 Mbps is available to her alone, continuously. In reality the connection may be shared with other family members, Wi-Fi signal may weaken through walls, the server may limit its sending speed, and protocol overhead and retransmissions consume part of the capacity. Improvements include downloading at a less busy time, sitting closer to the router or using a wired connection, closing other heavy downloads, and — if the household regularly needs more — upgrading the package. The calculation remains useful as a best-case estimate, not a guarantee.

### Creative Question 3
A small online shop keeps its product photos and accounts on cloud services: the owner uses ready-made online accounting software, and rents a virtual server for the shop's website. One day a caller claiming to be from her mobile-money provider says her account will be blocked unless she immediately tells him the OTP sent to her phone.

**a)** What is cloud computing?
**Answer:** Cloud computing is the delivery of computing services such as storage, software and servers over the internet on demand, without owning the underlying hardware.

**b)** Identify the cloud service models used by the shop.
**Answer:** The ready-made online accounting software is **SaaS** (Software as a Service). Renting a virtual server is **IaaS** (Infrastructure as a Service).

**c)** Explain two benefits the shop gets from using the cloud.
**Answer:** First, the owner can access accounts and photos from anywhere with internet, which suits an online business. Second, she does not need to buy and maintain her own server; the provider handles hardware, maintenance and much of the backup, and capacity can be scaled up during busy sale periods and down afterwards.

**d)** What should the owner do about the call? Analyse the risk and the correct response.
**Answer:** She must not share the OTP and should end the call. The caller is almost certainly a fraudster: genuine providers never ask for PIN or OTP, and the threat of immediate blocking is a pressure tactic. If she shared the OTP, the fraudster could complete a transaction as if he were her and empty her account. The correct response is to hang up, then — if she is worried — contact the provider herself through the official app or the helpline number from official material, and report the fraudulent number if a reporting channel exists. She should also keep two-step verification on and use different passwords for her shop and money accounts.
