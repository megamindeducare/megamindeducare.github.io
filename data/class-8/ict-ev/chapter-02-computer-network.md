# Class Eight — Information and Communication Technology (English Version)
## Chapter Two: Computer Network

> **Editorial note (সম্পাদকীয় নোট):** আসসালামু আলাইকুম। This is original
> lesson content written in Megamind Educare's own words. The chapter title
> is a factual curriculum item; all explanations, examples, names,
> activities and questions here are newly created for Megamind Educare. It
> is **not** a translation-copy of the Bangla Version chapter, and the
> examples, names and situations are deliberately different.
> বাংলা সহায়তা: প্রতিটি lesson-এ key term-এর বাংলা অর্থ দেওয়া আছে, যাতে
> English পড়তে গিয়ে অর্থ আটকে না যায়।
>
> **Book context:** Class 8 Information and Communication Technology
> (English Version), 2026 academic year, revised October 2025 edition as
> reported in the rehmanahmad chapter guide, has 5 chapters:
> 1. The Importance of Information & Communication Technology
> (reported pp. 1–19); 2. Computer Network (reported pp. 20–35);
> 3. Safe and Ethical Use of Information & Communication Technology
> (reported pp. 36–50); 4. Use of Spreadsheet (reported pp. 51–61);
> 5. Use of the Internet in Education and in Daily Life
> (reported pp. 62–74). The book is reported to have 80 pages. An older
> edition available on archive.org shows the same five chapter names,
> though its page numbers differ.
>
> **Unverified:** The printed pages have **not** been verified directly
> against a printed copy, so the page ranges above are reported and
> unverified. The six lesson titles below are an editorial arrangement by
> Megamind Educare, not a verified copy of the book's internal lesson
> headings. All person names used in examples (for example, Nusrat,
> Tanvir, Ananya) are fictional (কাল্পনিক নাম) and are used only for
> practice situations. Where a speed or distance could vary by technology
> and place, this chapter describes it in general words only, without
> claiming an exact figure.

### Chapter Introduction (অধ্যায় পরিচিতি)

আসসালামু আলাইকুম, dear learner!

Think of a school computer lab. One printer stands in a corner, yet every
computer in the room can send a page to it. A teacher saves a worksheet in
one place, and the whole class opens the same file. Nothing travels by
hand from desk to desk — the computers are **connected** (সংযুক্ত), and
they share. That connection is a **computer network** (কম্পিউটার নেটওয়ার্ক).

Now widen the picture. Your phone talks to a wireless earphone in your
pocket. The computers of a bank branch talk to computers in other towns.
A student in Bangladesh joins an online class with a teacher far away.
Behind all of these is the same idea, at different sizes: devices joined
together so that they can exchange information and share resources
(সম্পদ ভাগাভাগি করা).

In this chapter we shall learn, step by step:

- what a computer network is and what parts it is made of — server,
  client, media, network interface card, resource, user and protocol;
- how networks are grouped by the area they cover: PAN, LAN, MAN and WAN;
- the shapes or **topologies** (সংযোগের আকৃতি) in which computers are
  joined: bus, ring, star and mesh;
- why networks are useful — sharing information and software, cloud
  computing and social networks;
- the devices that build a network: hub, switch, router, modem and the
  LAN card;
- how satellites and optical fibre carry information over long distances.

Keep one habit throughout the chapter: whenever you meet a new device or
a new name, ask two questions — *what job does it do?* and *where does it
sit in the network?* A network becomes easy when every part has a clear
job.

### Learning Outcomes (শিখনফল)

After finishing this chapter, the learner will be able to—

1. define a computer network and name its parts: server, client, media,
   network interface card (NIC), resource, user and protocol;
2. distinguish PAN, LAN, MAN and WAN by the area each one covers, with a
   suitable example of each;
3. describe bus, ring, star and mesh topologies, and state one advantage
   and one limitation of each;
4. explain the uses of a network, including sharing information and
   software, cloud computing and social networks, with everyday examples;
5. state the job of a hub, a switch, a router, a modem and a LAN card,
   and tell a hub and a switch apart;
6. explain, in simple words, how satellite communication and optical
   fibre carry information, and where each is useful;
7. choose a suitable network type and topology for a given situation,
   such as a home, a school lab or offices in different towns, and give
   reasons for the choice;
8. follow basic electrical and equipment safety while observing or
   discussing network devices, without opening or rewiring any device.

**Key terms of the chapter (অধ্যায়ের মূল শব্দ):** network = নেটওয়ার্ক /
জালের মতো সংযোগব্যবস্থা; server = সার্ভার (সেবা প্রদানকারী কম্পিউটার);
client = ক্লায়েন্ট (সেবা গ্রহণকারী কম্পিউটার); protocol = প্রোটোকল
(যোগাযোগের নিয়মকানুন); topology = টপোলজি (সংযোগের আকৃতি);
cloud computing = ক্লাউড কম্পিউটিং (ইন্টারনেটভিত্তিক সেবা);
optical fibre = অপটিক্যাল ফাইবার (আলোর মাধ্যমে তথ্য বহনকারী তন্তু);
satellite = উপগ্রহ।

---

## Lesson 1: What a Computer Network Is — Its Parts

### Objective (উদ্দেশ্য)

To define a computer network and identify its parts — server, client,
media, network interface card, resource, user and protocol — and the job
of each part.

### Key Words (মূল শব্দ)

- network = নেটওয়ার্ক / সংযোগব্যবস্থা
- server = সার্ভার (সেবা প্রদানকারী কম্পিউটার)
- client = ক্লায়েন্ট (সেবা গ্রহণকারী কম্পিউটার)
- protocol = প্রোটোকল (যোগাযোগের নিয়ম)
- resource = সম্পদ (ভাগ করে ব্যবহারের জিনিস)

### Detailed Explanation (বিস্তারিত ব্যাখ্যা)

A single computer works alone. But the moment two or more computers are
joined so that they can exchange information (তথ্য আদান-প্রদান) and share
resources, we have a **computer network**. The joining may be done with
cables, or without cables through wireless signals (তারবিহীন সংকেত).
What matters is not the cable itself, but that the computers can
communicate and share.

Every network, small or large, is built from the same kinds of parts.
Let us meet them one by one.

**Server (সার্ভার).** A server is a computer that *provides* services to
other computers — for example, storing shared files, running a shared
application, or managing who may use the network. Because many computers
depend on it, a server is usually kept switched on for long hours and is
often more powerful than an ordinary desktop computer. The word "server"
can also mean the software that provides the service; in this chapter we
mostly mean the computer together with its service software.

**Client (ক্লায়েন্ট).** A client is a computer (or device) that *requests*
and uses the services of a server. The computers on students' desks in a
lab are usually clients: they ask the server for files, for printing, or
for permission to log in. One network normally has many clients and one
or a few servers. Remember the pair: the client asks, the server serves
(ক্লায়েন্ট চায়, সার্ভার সেবা দেয়).

**Media (মাধ্যম).** The media is the path along which information travels
between devices. It may be a cable — such as a twisted-pair network cable
or an optical fibre cable — or it may be the air itself, carrying radio
signals in a wireless network. Without a medium, there is no road for the
information to travel on.

**Network Interface Card — NIC (নেটওয়ার্ক ইন্টারফেস কার্ড).** Each computer
needs a doorway to the network. That doorway is the network interface
card, also called the LAN card. It prepares the computer's information
for sending, receives incoming information, and gives the computer its
own network identity so that messages can be addressed to it. In modern
computers and laptops the NIC is usually built into the main board; in
phones and tablets the wireless part does the same job.

**Resource (সম্পদ).** A resource is anything on the network that is shared
and used by more than one computer: a printer, a shared folder of files,
a software application, storage space, or an internet connection. Sharing
resources is the main reason networks exist — one good printer can serve
a whole lab instead of buying a printer for every desk.

**User (ব্যবহারকারী).** The user is the person who uses the network
through a client computer. Networks often keep user accounts with names
and passwords, so that each person can reach their own files and only the
resources they are allowed to use. Keeping accounts tidy and passwords
private is part of using a network responsibly.

**Protocol (প্রোটোকল).** When people talk, they follow shared rules: a
common language, taking turns, and ways of checking that a message was
understood. Computers need the same. A protocol is the agreed set of
rules for communication — how information is packed, addressed, sent,
checked and acknowledged. If two devices follow the same protocol, they
can understand each other, whatever company made them.

| Part (অংশ) | Job in the network (কাজ) | Everyday picture (পরিচিত ছবি) |
|---|---|---|
| Server | Provides files, services and control | The library counter that issues books |
| Client | Requests and uses services | A reader asking for a book |
| Media | Carries information between devices | The road the messenger walks on |
| NIC / LAN card | Connects a computer to the network | The doorway of a house |
| Resource | Shared printer, files, software, internet | One tube-well shared by many homes |
| User | The person using the network | The reader with a library card |
| Protocol | Agreed rules of communication | The shared language and manners of talk |

> **Definition:** A **computer network** is a group of two or more
> computers and devices connected together so that they can exchange
> information and share resources. A **server** provides services, a
> **client** requests them, the **media** carries the information, the
> **NIC** connects each computer to the network, a **resource** is what
> is shared, the **user** is the person who uses it, and a **protocol**
> is the set of rules that makes the communication possible.

**Rule:** Client asks, server serves, media carries, protocol governs.
(ক্লায়েন্ট চায়, সার্ভার সেবা দেয়, মাধ্যম বহন করে, প্রোটোকল নিয়ম দেয়।)

### Worked Example 1

In a school lab, 20 student computers open a worksheet stored on one
central computer, and all of them print through one printer. Identify the
server, the clients and one resource.

- Step 1: The central computer stores the worksheet and provides it to
  others, so it is the **server**.
- Step 2: The 20 student computers request the worksheet, so they are
  the **clients**.
- Step 3: The single printer used by everyone is a shared **resource**
  (the shared worksheet folder is another resource).
- **Answer:** Server — the central computer; clients — the 20 student
  computers; resource — the shared printer (and the shared folder).

### Worked Example 2

Nusrat (a fictional name) connects her laptop to the school network with a
cable. Name the part of the network that (a) the cable is, and (b) the
laptop uses to join the network.

- Step 1: The cable is the path along which information travels, so it
  is the **media**.
- Step 2: Inside the laptop, the **network interface card (NIC / LAN
  card)** is the doorway through which the laptop joins the network.
- **Answer:** (a) Media; (b) the NIC (LAN card).

### Worked Example 3

Two computers from different companies are connected by a cable, yet they
cannot exchange files until both are set to follow the same communication
rules. Which part of the network is missing or mismatched?

- Step 1: The hardware path exists — media and NICs are present.
- Step 2: What the computers lack is a common agreed set of rules for
  packing, addressing and checking messages.
- **Answer:** The **protocol**. Devices must follow the same protocol to
  understand each other.

```svg-spec
Figure: "Parts of a small network" labelled diagram.
- Centre-left: a tall box labelled "Server (সার্ভার)" with a small stack
  of folder icons inside.
- Around it, four smaller computer icons labelled "Client (ক্লায়েন্ট) 1–4",
  each with a tiny label "NIC" at its connection point.
- Lines from each client to the server, labelled "Media — cable / wireless
  (মাধ্যম)".
- Top-right: a printer icon labelled "Shared resource (ভাগ করা সম্পদ)".
- Bottom: a speech-bubble banner labelled "Protocol = agreed rules of
  communication (প্রোটোকল = যোগাযোগের নিয়ম)".
- Caption: "Client asks, server serves (ক্লায়েন্ট চায়, সার্ভার সেবা দেয়)".
- Symbolic icons, boxes and labels only; no pictures of people.
```

### Safe Practical Activity (নিরাপদ ব্যবহারিক কাজ)

With your teacher's permission, *observe* the school lab network from
your seat: count the client computers, find where the shared printer
stands, and note whether connections look wired or wireless. Draw the
arrangement in your notebook and label server, clients, media and
resource. **Electrical safety:** do not unplug, pull or open any cable,
socket or device, and never touch a damaged wire or a wet switch — only
look, draw and discuss. If you see a loose or damaged cable, tell your
teacher; do not fix it yourself.

### ⚠ Common Mistakes (সাধারণ ভুল)

- Thinking a network means only the internet. A network can be just two
  computers in one room sharing a printer, with no internet at all.
- Calling every computer a server. The server is the one that *provides*
  services; the many computers that *request* them are clients.
- Forgetting the protocol. Cables alone do not make computers understand
  each other; shared rules are also needed.

### Try Yourself (নিজে করো)

1. A home has two laptops sharing one internet connection through a small
   box, and both print to one printer. Name one resource in this network.
   **Answer:** The shared printer (or the shared internet connection) is
   a resource.
2. Which part of a network is the "doorway" through which a computer
   joins the network?
   **Answer:** The network interface card (NIC), also called the LAN card.

---

## Lesson 2: Types of Networks by Area — PAN, LAN, MAN, WAN

### Objective (উদ্দেশ্য)

To classify networks as PAN, LAN, MAN and WAN according to the area they
cover, and to give a suitable example of each.

### Key Words (মূল শব্দ)

- PAN (Personal Area Network) = ব্যক্তিগত এলাকার নেটওয়ার্ক
- LAN (Local Area Network) = স্থানীয় এলাকার নেটওয়ার্ক
- MAN (Metropolitan Area Network) = মহানগর এলাকার নেটওয়ার্ক
- WAN (Wide Area Network) = বিস্তৃত এলাকার নেটওয়ার্ক
- coverage area = আওতাভুক্ত এলাকা

### Detailed Explanation (বিস্তারিত ব্যাখ্যা)

Networks come in very different sizes. A phone and its earphone form a
tiny network around one person; the internet joins computers across the
whole world. We classify networks by the **area they cover**
(কতটুকু এলাকা জুড়ে আছে) into four main types. Think of them as four
growing circles: person, place, city, world.

**PAN — Personal Area Network (ব্যক্তিগত এলাকার নেটওয়ার্ক).** A PAN is the
smallest network, built around a single person. It connects personal
devices that stay close to the body or on one desk: a phone with wireless
earphones, a smartwatch with a phone, or a laptop with a wireless mouse.
Its reach is only the space immediately around the user, and it usually
uses short-range wireless technology.

**LAN — Local Area Network (স্থানীয় এলাকার নেটওয়ার্ক).** A LAN covers a
limited place such as a home, a school building, an office floor or a
computer lab. The computers in one school lab, joined by cables or Wi-Fi
so that they share a printer and files, form a LAN. Because the distances
are short and the owner controls the whole network, a LAN is generally
fast and easy to manage. Most networks we meet every day at home, school
or office are LANs.

**MAN — Metropolitan Area Network (মহানগর এলাকার নেটওয়ার্ক).** A MAN covers
a city or a large campus area — bigger than one building, smaller than a
country. For example, when the branches of an organisation across one
city, or the buildings of a large university spread over a town, are
joined into one network, that is a MAN. A MAN is often formed by linking
several LANs within the city, sometimes using services provided by a
telecommunication company.

**WAN — Wide Area Network (বিস্তৃত এলাকার নেটওয়ার্ক).** A WAN covers a very
large area: many towns, a whole country, or even several countries and
continents. The bank branches of a country joined together, or the
offices of a company in different countries exchanging data, use a WAN.
The internet itself is the largest WAN of all — a network of networks
spanning the world. Because distances are great, a WAN usually depends on
telecommunication links such as optical fibre, telephone lines or
satellites, which we shall meet in Lesson 6.

| Type | Full form | Area covered | Example |
|---|---|---|---|
| PAN | Personal Area Network | Around one person | Phone + wireless earphones + smartwatch |
| LAN | Local Area Network | A home, lab, building or office | School computer lab sharing a printer |
| MAN | Metropolitan Area Network | A city or large campus | City branches of an organisation joined together |
| WAN | Wide Area Network | Towns, country or the world | Bank branches across the country; the internet |

Notice the pattern: as the area grows, the network usually becomes more
complex and depends more on outside communication services. A PAN and a
LAN are normally owned and managed by the user or the institution itself,
while a MAN or WAN commonly uses links hired from telecommunication
providers. The four types also nest inside each other: your PAN devices
join a home LAN, the home LAN reaches the city's network, and that in
turn connects to the worldwide WAN — the internet.

> **Definition:** Networks are classified by coverage area into **PAN**
> (around a person), **LAN** (a home, building or office), **MAN** (a
> city or large campus) and **WAN** (a large region, country or the
> world). The internet is the largest WAN.

**Rule:** Person, Place, City, World — PAN, LAN, MAN, WAN.
(ব্যক্তি, জায়গা, শহর, বিশ্ব — PAN, LAN, MAN, WAN।)

### Worked Example 1

Tanvir (a fictional name) listens to music on wireless earphones connected
to his phone, while his smartwatch also exchanges data with the phone.
What type of network is this, and why?

- Step 1: The devices belong to one person and stay close to him.
- Step 2: A network around a single person is a Personal Area Network.
- **Answer:** It is a **PAN**, because it connects one person's personal
  devices over a very small area.

### Worked Example 2

A school joins the computers of its computer lab, library and office —
all inside one building — so that they share files and one printer.
Classify this network.

- Step 1: The network covers one building and is managed by the school
  itself.
- Step 2: A network covering a limited place such as a building is a
  Local Area Network.
- **Answer:** It is a **LAN**.

### Worked Example 3

A bank connects its branches in many districts of the country so that an
account holder can deposit money in one town and withdraw it in another.
Classify this network, and say how it differs from a MAN.

- Step 1: The branches are spread across the whole country, far beyond
  one city.
- Step 2: A network covering a country or larger area is a Wide Area
  Network; a MAN would cover only one city or large campus.
- **Answer:** It is a **WAN**; unlike a MAN, which stays within a city,
  this network spans many towns across the country.

```svg-spec
Figure: "Four growing circles" diagram of network types by area.
- Four concentric circles, smallest to largest, labelled from inside out:
  "PAN — around a person (ব্যক্তি)", "LAN — home / building (বাড়ি / ভবন)",
  "MAN — a city (শহর)", "WAN — country / world (দেশ / বিশ্ব)".
- In the PAN circle, small icons: phone, earphones, watch.
- In the LAN ring, a house and a school building icon.
- In the MAN ring, a cluster of city building icons.
- In the outer WAN ring, a simple globe outline with dotted links between
  points.
- Caption: "Person, Place, City, World (ব্যক্তি, জায়গা, শহর, বিশ্ব)".
- Symbolic icons only; no pictures of people, no map of any real place.
```

### Safe Practical Activity (নিরাপদ ব্যবহারিক কাজ)

In your notebook, make a four-row table (PAN, LAN, MAN, WAN) and write
one example of each from your own surroundings — for example, devices at
home, the school lab, and services you know in your town. Compare tables
with a partner and correct each other kindly. **Electrical safety:** this
is a paper activity; do not switch devices on or off, plug or unplug
anything, or open any device to "check" — observe only what is already
visible, and ask your teacher if you are unsure.

### ⚠ Common Mistakes (সাধারণ ভুল)

- Calling every network "the internet". A LAN in a lab is a network even
  when it has no internet connection; the internet is one very large WAN.
- Confusing MAN and WAN: a MAN stays within a city or large campus,
  while a WAN spreads over towns, a country or the world.
- Thinking size is decided by the number of computers alone. The deciding
  feature in this classification is the **area covered**.

### Try Yourself (নিজে করো)

1. The offices of a company in Dhaka, Chattogram and Khulna exchange data
   through one joined network. Which type is it?
   **Answer:** A WAN, because it covers several distant towns of the
   country.
2. A laptop, a wireless mouse and a phone on one student's desk exchange
   data with each other. Which type is it?
   **Answer:** A PAN, because it is a small network around one person.

---

## Lesson 3: Network Topologies

### Objective (উদ্দেশ্য)

To describe bus, ring, star and mesh topologies and state an advantage
and a limitation of each.

### Key Words (মূল শব্দ)

- topology = টপোলজি (সংযোগের আকৃতি / বিন্যাস)
- bus topology = বাস টপোলজি (একটি মূল তারে সবাই)
- ring topology = রিং টপোলজি (বৃত্তাকার সংযোগ)
- star topology = স্টার টপোলজি (কেন্দ্রীয় যন্ত্র ঘিরে)
- mesh topology = মেশ টপোলজি (জালের মতো বহু সংযোগ)

### Detailed Explanation (বিস্তারিত ব্যাখ্যা)

Two networks may contain the same computers yet join them in different
shapes. The shape or arrangement in which computers are connected is
called the network **topology** (সংযোগের বিন্যাস). The shape matters: it
affects cost, ease of repair, and what happens when one part fails. We
shall study four common topologies — bus, ring, star and mesh. Picture
them as four ways of arranging houses and roads in a village.

**Bus topology (বাস টপোলজি).** In a bus network, all computers connect to
one main cable, called the backbone (মূল তার), like houses along a single
main road. Information sent by one computer travels along the backbone,
and every computer can "hear" it, though only the addressed computer
accepts it. A bus network is simple and needs little cable, so it is
cheap to set up for a small number of computers. Its weakness is the
single backbone: if the main cable breaks, the whole network stops, and
as more computers are added, they must share the one road, so the network
slows down.

**Ring topology (রিং টপোলজি).** In a ring network, each computer connects
to two neighbours, forming a closed loop (বদ্ধ বৃত্ত). Information passes
from computer to computer around the ring until it reaches its
destination. Because messages travel in an orderly way around the loop,
a ring can handle steady traffic well. But the loop is fragile: if one
computer or one link in the ring fails, communication around the ring can
be disturbed, and finding the faulty point may take time.

**Star topology (স্টার টপোলজি).** In a star network, every computer has
its own cable to one central device, such as a switch or hub (Lesson 5),
like spokes meeting at the centre of a wheel. All communication passes
through the centre. This is the most common arrangement in homes, schools
and offices today. Its great strength is that if one computer's cable
fails, only that computer is cut off — the rest keep working — and adding
or removing a computer is easy. Its weakness is the centre itself: if the
central device fails, the whole network stops, and it needs more cable
than a bus network.

**Mesh topology (মেশ টপোলজি).** In a mesh network, computers are joined by
many links, so that information can travel by several different routes —
like a town with many connecting roads. If one link fails, messages
simply take another path, which makes a mesh very reliable. That is why
mesh-like arrangements are valued where failure is costly. The price is
complexity: many cables or wireless links are needed, and setting up and
managing the network is harder and more expensive.

| Topology | Shape | One advantage | One limitation |
|---|---|---|---|
| Bus | All on one main cable | Simple, little cable, low cost | Backbone break stops everything; slows as it grows |
| Ring | Closed loop of neighbours | Orderly flow of messages | One faulty link or computer disturbs the loop |
| Star | All joined to a central device | One cable failure affects one computer; easy to extend | Central device failure stops the network |
| Mesh | Many interlinking routes | Very reliable; alternate paths exist | Complex and costly to build and manage |

Real networks often mix these shapes. A school may use a star inside each
lab and join the labs together in another arrangement. What matters is to
match the shape to the need: cost, reliability and ease of repair.

> **Definition:** **Topology** is the arrangement in which computers in a
> network are connected. In a **bus**, all share one main cable; in a
> **ring**, computers form a closed loop; in a **star**, all connect to
> a central device; in a **mesh**, many links give several possible
> routes for information.

**Rule:** Bus — one road; Ring — one loop; Star — one centre; Mesh —
many roads. (বাস — একটি রাস্তা; রিং — একটি বৃত্ত; স্টার — একটি কেন্দ্র;
মেশ — অনেক রাস্তা।)

### Worked Example 1

In a small office, six computers are each connected by their own cable to
one central switch. One computer's cable is damaged, but the other five
keep working. Which topology is this, and why did the others keep
working?

- Step 1: Every computer has its own link to a central device — that is
  the star shape.
- Step 2: In a star, each cable serves only one computer, so one damaged
  cable cuts off only that computer.
- **Answer:** **Star topology**; the other computers kept working because
  their own cables to the centre were unharmed.

### Worked Example 2

Ananya (a fictional name) reads about an old small network where all
computers hang from one main cable. When the main cable was cut during
repair work, every computer lost connection. Name the topology and the
part whose failure caused the problem.

- Step 1: All computers on one main cable is the bus arrangement.
- Step 2: The single main cable, the backbone, is the weak point of a
  bus network.
- **Answer:** **Bus topology**; the failure of the backbone cable stopped
  the whole network.

### Worked Example 3

A hospital wants its emergency department network to keep working even if
one link fails, because patient information must always get through.
Which topology suits it best, and what is the trade-off?

- Step 1: The key need is reliability — an alternate route when a link
  fails.
- Step 2: A mesh gives many routes, so messages can go another way; the
  trade-off is higher cost and complexity.
- **Answer:** **Mesh topology**; it is the most reliable, but it costs
  more and is harder to set up and manage.

```svg-spec
Figure: Four-panel diagram, "Network topologies (টপোলজি)".
- Panel 1 "Bus (বাস)": one horizontal thick line (backbone) with five
  computer icons hanging from it by short vertical lines.
- Panel 2 "Ring (রিং)": six computer icons arranged in a circle, each
  joined to its two neighbours, with a curved arrow showing the direction
  of travel.
- Panel 3 "Star (স্টার)": one central box labelled "Switch" with six
  computer icons around it, each joined to the centre by its own line.
- Panel 4 "Mesh (মেশ)": six dots (nodes) with many criss-crossing lines
  joining them, showing several possible routes.
- Caption under the panels: "Bus — one road; Ring — one loop; Star — one
  centre; Mesh — many roads".
- Simple icons, lines and labels only; no pictures of people.
```

### Safe Practical Activity (নিরাপদ ব্যবহারিক কাজ)

Using string or wool on a desk (not connected to any device), model the
four topologies with bottle caps or paper squares as "computers": lay out
a bus, a ring, a star and a small mesh, and for each one point to what
happens if you remove one link. Sketch each model in your notebook.
**Electrical safety:** use only string and paper on the desk; never use
real network or electric cables as toys, and do not touch the lab's
actual wiring, switches or sockets.

### ⚠ Common Mistakes (সাধারণ ভুল)

- Saying a star network has no weak point. Its centre is the weak point:
  if the central device fails, the whole star stops.
- Confusing bus and star because both use cables. In a bus there is one
  shared main cable; in a star each computer has its own cable to the
  centre.
- Thinking mesh is always the best choice. It is the most reliable, but
  its cost and complexity make it unsuitable for a small home or lab.

### Try Yourself (নিজে করো)

1. In which topology do computers form a closed loop, each joined to two
   neighbours?
   **Answer:** Ring topology.
2. A school lab must be easy to extend when new computers arrive, and one
   faulty cable should not stop the class. Which topology do you suggest?
   **Answer:** Star topology — new computers join the centre easily, and
   one cable failure affects only one computer.

---

## Lesson 4: Uses of Networks and Cloud Computing

### Objective (উদ্দেশ্য)

To explain the main uses of computer networks — sharing information and
software, cloud computing and social networks — with everyday examples.

### Key Words (মূল শব্দ)

- sharing = ভাগাভাগি করে ব্যবহার
- cloud computing = ক্লাউড কম্পিউটিং
- social network = সামাজিক নেটওয়ার্ক
- upload = আপলোড (তথ্য পাঠানো/তোলা)
- download = ডাউনলোড (তথ্য নামানো)

### Detailed Explanation (বিস্তারিত ব্যাখ্যা)

Why do we connect computers at all? Because a network lets people and
machines **share** and **communicate** (ভাগাভাগি ও যোগাযোগ) in ways a
lone computer cannot. Let us look at the main uses.

**Sharing information (তথ্য ভাগাভাগি).** In a network, a file saved in a
shared place can be opened by everyone who has permission — a teacher's
worksheet for the whole class, a notice for all office staff, or a
family's photographs on a home network. There is no need to carry pen
drives from desk to desk, and everyone sees the same, latest version.
Email, messaging and video calls are also information sharing: the
network carries words, pictures, sound and video between people near and
far.

**Sharing software and hardware (সফটওয়্যার ও যন্ত্র ভাগাভাগি).** A network
can share programs as well as files. Instead of installing and updating
the same application separately on every computer, it can be provided
from a server, so all clients use one maintained copy. Hardware is shared
too: one printer, one scanner or one internet connection can serve many
computers. Sharing saves money, space and effort (অর্থ, জায়গা ও শ্রম
বাঁচে), and makes maintenance easier because there are fewer copies to
look after.

**Cloud computing (ক্লাউড কম্পিউটিং).** "The cloud" is not a cloud in the
sky; it means services provided over the internet from powerful computers
in data centres (তথ্যকেন্দ্র) run by service providers. In cloud
computing, we use storage, software or computing power through the
network instead of keeping everything on our own device. When you save a
document in an online drive, write in an online document editor, or watch
a lesson streamed from a learning platform, you are using the cloud. Its
strengths are that files can be reached from different devices and places,
and we do not need a very powerful computer of our own. Its limits are
that it needs an internet connection, and we must take care with accounts
and passwords, because our information rests on someone else's computers.

**Social networks (সামাজিক নেটওয়ার্ক).** A social network is an online
service where people create profiles, connect with others, and share
messages, photographs, videos and ideas. Classes use them to share study
material, families to stay in touch across distances, and communities to
announce events. Used wisely, social networks help learning and
friendship; used carelessly, they can waste time, spread false
information, or expose private details. So we share thoughtfully, respect
others — girls and boys, and people of every faith and background alike —
never bully, and never post what we would not say face to face.

| Use (ব্যবহার) | What is shared or done | Example |
|---|---|---|
| Information sharing | Files, messages, notices | Teacher's worksheet for the whole class |
| Software sharing | One maintained copy for all clients | Application provided from the school server |
| Hardware sharing | Printer, scanner, internet connection | One printer for a whole lab |
| Cloud computing | Storage and software over the internet | Online drive, online document editor |
| Social network | Profiles, posts, messages, groups | Class study group sharing notes |

Notice how these uses build on earlier lessons: sharing needs resources
and a server (Lesson 1), happens inside a LAN or across a WAN (Lesson 2),
and travels through whatever topology joins the machines (Lesson 3).

> **Definition:** Networks are used to **share information, software and
> hardware**, to communicate, and to reach services such as **cloud
> computing** — storage and software provided over the internet — and
> **social networks**, where people connect and share with one another
> online.

**Rule:** Share the file, share the tool, reach the cloud, connect with
care. (তথ্য ভাগ করো, যন্ত্র ভাগ করো, ক্লাউড ব্যবহার করো, সতর্কভাবে
যোগাযোগ করো।)

### Worked Example 1

A teacher saves one worksheet on the school server, and thirty students
open it from their lab computers. Which use of a network is this, and
what does it save?

- Step 1: One file is being opened by many computers through the network.
- Step 2: This is information sharing; it saves carrying copies to each
  desk and ensures everyone has the same version.
- **Answer:** **Information sharing**; it saves time and effort and keeps
  one latest copy for all.

### Worked Example 2

Rahim (a fictional name) writes an essay in an online document editor at
school, then continues the same essay at home on a different computer,
without carrying any pen drive. Explain how this is possible.

- Step 1: The document is not stored only on the school computer; it is
  stored by an online service and reached through the internet.
- Step 2: Storage and software provided over the internet is cloud
  computing, so any device with his account and an internet connection
  can open the essay.
- **Answer:** He is using **cloud computing** — the essay lives in online
  storage, so he can reach it from different devices and places.

### Worked Example 3

A class creates an online group to share homework reminders and study
notes. Name the kind of service this is, and state two rules for using it
well.

- Step 1: People with profiles connecting and sharing in a group is a
  social network service.
- Step 2: Good rules include sharing only true and helpful information,
  respecting everyone, never bullying, and not posting private details.
- **Answer:** A **social network**; use it respectfully — share verified,
  helpful material, treat everyone with equal respect, and keep private
  information private.

```svg-spec
Figure: "Uses of a network" four-panel symbolic diagram.
- Panel 1 "Share information (তথ্য ভাগাভাগি)": one folder icon in the
  centre with arrows out to four computer icons.
- Panel 2 "Share hardware (যন্ত্র ভাগাভাগি)": one printer icon with lines
  from three computer icons converging on it.
- Panel 3 "Cloud computing (ক্লাউড)": a cloud outline containing a folder
  and a document icon, with dashed lines down to a laptop, a phone and a
  desktop icon.
- Panel 4 "Social network (সামাজিক নেটওয়ার্ক)": circles (profile nodes)
  joined by lines in a web, with small message-bubble icons.
- Caption: "Share, save, connect — with care (ভাগ করো, সংরক্ষণ করো,
  সতর্কভাবে যুক্ত হও)".
- Icons and labels only; no pictures of people, no real brand logos.
```

### Safe Practical Activity (নিরাপদ ব্যবহারিক কাজ)

In pairs, list five things your school or home already shares through a
network (for example, a printer, files, an internet connection) and write
beside each one what it saves — money, time or effort. Then write two
rules your class should follow in any online study group. Discuss, do not
post anything during the activity. **Electrical safety:** paper work
only; do not plug in, unplug or move any shared device, and keep drinks
away from computers and sockets at all times.

### ⚠ Common Mistakes (সাধারণ ভুল)

- Thinking "the cloud" is a real cloud or a place in the sky. It is
  services run on providers' computers and reached through the internet.
- Believing sharing means everyone may see everything. Sharing works with
  permission: accounts and passwords decide who may open what.
- Treating a social network as a private diary. Posts can be copied and
  spread, so private details and unkind words must never be posted.

### Try Yourself (নিজে করো)

1. One scanner in an office is used by eight computers through the
   network. Which use of a network is this?
   **Answer:** Hardware sharing.
2. Fatema (a fictional name) stores her project photos in an online drive
   and opens them from her cousin's computer in another town. What kind
   of service is she using?
   **Answer:** Cloud computing (online storage reached through the
   internet).

---

## Lesson 5: Network Devices — Hub, Switch, Router, Modem

### Objective (উদ্দেশ্য)

To state the job of a hub, a switch, a router, a modem and a LAN card,
and to distinguish a hub from a switch.

### Key Words (মূল শব্দ)

- hub = হাব (সবাইকে পাঠানো কেন্দ্রীয় যন্ত্র)
- switch = সুইচ (নির্দিষ্ট ঠিকানায় পাঠানো যন্ত্র)
- router = রাউটার (নেটওয়ার্কগুলোকে যুক্ত করা যন্ত্র)
- modem = মডেম (সংকেত রূপান্তরের যন্ত্র)
- LAN card = ল্যান কার্ড (নেটওয়ার্কে যুক্ত হওয়ার কার্ড)

### Detailed Explanation (বিস্তারিত ব্যাখ্যা)

Cables and computers alone do not make a working network. Special devices
receive information, decide where it should go, and pass it on. Let us
meet the main ones, from inside the computer outward.

**LAN card / NIC (ল্যান কার্ড).** We met this in Lesson 1: the network
interface card is the doorway through which a computer joins the network.
It may be a card fitted inside a desktop computer, a part built into the
main board, or the wireless unit inside a laptop or phone. Each NIC has
its own identity on the network, so that messages can be addressed to the
right computer. Without a NIC, a computer cannot take part in the network
at all.

**Hub (হাব).** A hub is a simple central device used to join computers in
a small network, typically in a star shape. When information arrives at a
hub from one computer, the hub sends it out to **all** the other
connected computers (সবাইকে পাঠায়), whether they need it or not. Only the
addressed computer accepts it; the rest ignore it. This is simple and
cheap, but wasteful: the shared path stays busy with copies nobody needs,
so a hub network slows down as traffic grows, and information is exposed
to every connected computer.

**Switch (সুইচ).** A switch also joins computers at the centre of a star,
but it is smarter than a hub. A switch learns which computer is connected
to which of its ports, and sends information **only to the addressed
computer** (শুধু নির্দিষ্ট কম্পিউটারে পাঠায়). Because messages are not
copied to everyone, the network stays freer, faster in practice and more
private. For these reasons switches have largely replaced hubs in homes,
schools and offices.

**Router (রাউটার).** A router connects **different networks** to each
other (ভিন্ন নেটওয়ার্ক যুক্ত করে) and chooses the path information should
take between them — as its name suggests, it finds a *route*. The small
box at home that joins the home LAN to the internet is doing a router's
job: devices inside the home talk through it, and anything meant for
outside is forwarded towards the internet, while replies are guided back
to the right device. Routers are the junction points that link LANs into
MANs and WANs, and countless routers together carry the traffic of the
internet.

**Modem (মডেম).** Information inside a computer is digital (ডিজিটাল),
while some communication lines carry signals in a different form. A modem
converts (রূপান্তর করে) between the computer's digital information and the
form of signal the line can carry, and back again at the other end. The
name itself comes from its two jobs: **mo**dulating and **dem**odulating
the signal. In many homes today the modem and router jobs are combined in
one box provided by the internet service provider, which is why the two
names are often confused — but their jobs are different: the modem
converts the signal, the router directs the traffic.

| Device (যন্ত্র) | Main job (প্রধান কাজ) | Picture to remember |
|---|---|---|
| LAN card / NIC | Joins one computer to the network | The doorway of a house |
| Hub | Sends incoming information to all connected computers | Announcing to the whole room |
| Switch | Sends information only to the addressed computer | Handing a letter to the right person |
| Router | Connects different networks and chooses paths | A junction guiding traffic between towns |
| Modem | Converts between digital information and line signals | A translator between two languages |

> **Definition:** A **LAN card (NIC)** joins a computer to the network. A
> **hub** forwards information to all connected computers, while a
> **switch** forwards it only to the addressed computer. A **router**
> connects different networks and chooses the path for information, and a
> **modem** converts between a computer's digital information and the
> signal form carried by a communication line.

**Rule:** Hub tells everyone; switch tells the right one; router joins
networks; modem translates signals. (হাব সবাইকে বলে; সুইচ ঠিকজনকে বলে;
রাউটার নেটওয়ার্ক যুক্ত করে; মডেম সংকেত অনুবাদ করে।)

### Worked Example 1

In a lab, computer A sends a file to computer C through a central device.
Computers B and D also receive copies and must ignore them. Is the central
device a hub or a switch? Give a reason.

- Step 1: The information was sent to all connected computers, not only
  to the addressed one.
- Step 2: Sending to everyone is the behaviour of a hub; a switch would
  send only to computer C.
- **Answer:** It is a **hub**, because it forwarded the file to every
  computer instead of only the addressed one.

### Worked Example 2

Shuvo (a fictional name) has a home LAN of a laptop, a phone and a smart
TV. All three reach the internet through one box, which also keeps their
home traffic separate from outside traffic. Which device job is the box
doing, and what other job may be combined in the same box?

- Step 1: Joining the home network to another network (the internet) and
  directing traffic between them is the router's job.
- Step 2: The same box often also converts signals for the provider's
  line, which is the modem's job.
- **Answer:** The box works as a **router**, and commonly also contains a
  **modem** in the same unit.

### Worked Example 3

A desktop computer in the lab cannot join the network at all: no cable
connection is detected, although the cable and switch work with other
computers. Which part should the technician check first?

- Step 1: The cable and switch are proven good by other computers.
- Step 2: The computer's own doorway to the network is its LAN card
  (NIC); if it is faulty or missing, the computer cannot join.
- **Answer:** The computer's **LAN card / NIC** should be checked first.

```svg-spec
Figure: "Hub versus switch, router and modem" symbolic diagram.
- Left panel "Hub (হাব)": one central box labelled "Hub" joined to four
  computer icons; a message from computer A shown with arrows to B, C and
  D, captioned "Sends to everyone (সবাইকে পাঠায়)".
- Middle panel "Switch (সুইচ)": one central box labelled "Switch" joined
  to four computer icons; a single highlighted arrow from A to C only,
  captioned "Sends to the right one (ঠিকজনকে পাঠায়)".
- Right panel: a home outline containing laptop and phone icons joined to
  a box labelled "Router + Modem", with a line from the box to a cloud
  labelled "Internet", captioned "Router joins networks; modem translates
  signals".
- Icons, boxes and arrows only; no pictures of people, no brand logos.
```

### Safe Practical Activity (নিরাপদ ব্যবহারিক কাজ)

From your seat, observe the lab's central device (switch or similar) if
your teacher points it out: count how many cables enter it and note the
small blinking lights. In your notebook, draw the star arrangement and
label the central device, one client and its LAN card position. **Electrical
safety:** look only — do not touch, unplug, press buttons on, or open any
network device, power adapter or socket, and never pull a cable to "test"
it. Any repair is work for a trained technician, not for learners.

### ⚠ Common Mistakes (সাধারণ ভুল)

- Treating hub and switch as the same. A hub sends to everyone; a switch
  sends only to the addressed computer.
- Confusing router and modem because they often share one box. The router
  directs traffic between networks; the modem converts signal forms.
- Forgetting the LAN card. A computer without a working NIC cannot join
  the network, however good the cables and switch are.

### Try Yourself (নিজে করো)

1. Which device connects different networks and chooses the path for
   information between them?
   **Answer:** The router.
2. A network stays busy and slow because every message is copied to all
   computers. Which central device is likely in use, and what would
   improve it?
   **Answer:** A hub is likely in use; replacing it with a switch, which
   sends only to the addressed computer, would improve the network.

---

## Lesson 6: Satellite Communication and Optical Fibre

### Objective (উদ্দেশ্য)

To explain in simple words how satellite communication and optical fibre
carry information, and where each is useful.

### Key Words (মূল শব্দ)

- satellite = উপগ্রহ / স্যাটেলাইট
- orbit = কক্ষপথ
- optical fibre = অপটিক্যাল ফাইবার
- light signal = আলোর সংকেত
- bandwidth = ব্যান্ডউইথ (তথ্য বহনের ক্ষমতা)

### Detailed Explanation (বিস্তারিত ব্যাখ্যা)

A WAN may have to cross rivers, seas, mountains and whole continents.
Two technologies are especially important for such long journeys:
**satellite communication** (উপগ্রহ যোগাযোগ), which sends signals through
space, and **optical fibre** (অপটিক্যাল ফাইবার), which sends signals as
light through hair-thin strands of glass or plastic. They solve the same
problem — carrying information far — in very different ways.

**Satellite communication.** A communication satellite is a device placed
in **orbit** (কক্ষপথ) around the Earth, carrying equipment that receives
signals from the ground and sends them back down to another place. A
ground station sends information up to the satellite (uplink), and the
satellite relays it down (downlink) to a distant ground station, which
passes it into the local network. Because one satellite can "see" a very
large area of the Earth, satellite links can reach remote villages,
islands, ships at sea and places where laying cables is difficult or
impossible. They are also used for broadcasting television and for
connecting far-apart offices. The journey up to space and back is long,
so a small delay can be noticed in some uses, and the equipment and
service can be costly; satellites are therefore used where their wide
reach is truly needed.

**Optical fibre.** An optical fibre is a very thin strand, usually of
glass, that carries information as pulses of **light** (আলোর ঝলক). The
light is guided along inside the strand, reflecting from its inner walls,
so the signal can travel a long way with very little weakening. Because
light pulses can be sent extremely rapidly and many signals can share one
fibre, optical fibre offers very high **bandwidth** — a great capacity to
carry information — which is why it forms the backbone (মেরুদণ্ড) of the
internet between towns and countries, including cables laid under the
sea. Fibre is also not disturbed by electrical interference (বৈদ্যুতিক
ব্যাঘাত) from nearby power lines. Its limits are practical: fibres must
be laid and protected, they can be cut by digging or accidents, and
joining or repairing them needs trained technicians with special tools.

| Feature | Satellite communication | Optical fibre |
|---|---|---|
| How information travels | Radio signals up to an orbiting satellite and back down | Light pulses inside a thin glass strand |
| Where it shines | Remote areas, islands, ships, broadcasting | High-capacity links between towns and countries |
| Main strength | Covers a huge area without ground cables | Very high bandwidth; steady, clear signal |
| Main limitation | Long journey can add delay; costly service | Must be laid and protected; can be cut |

In real life the two work together with other links. Your message may
travel by Wi-Fi to a router, by optical fibre across the country and
under the sea, and — for a friend on a remote island — by satellite for
the last part of the journey. A network is a team of technologies, each
doing the part it does best.

> **Definition:** **Satellite communication** relays signals through a
> satellite in orbit, reaching very large and remote areas without ground
> cables. **Optical fibre** carries information as light pulses through
> thin glass strands, giving very high bandwidth over long distances and
> forming the backbone of modern networks.

**Rule:** Satellite reaches where cables cannot; fibre carries the most
where cables can go. (যেখানে তার পৌঁছায় না, সেখানে উপগ্রহ; যেখানে তার
যায়, সেখানে ফাইবার সবচেয়ে বেশি বহন করে।)

### Worked Example 1

A small island community has no cable connection to the mainland, yet its
school joins online classes and its clinic sends reports to a district
hospital. Which technology most likely provides the link, and why?

- Step 1: Laying a cable across the sea to a small island may be
  difficult or not yet done.
- Step 2: A satellite can relay signals between the island and the
  mainland without any ground cable between them.
- **Answer:** **Satellite communication**, because it can reach remote
  places where cables are absent or impractical.

### Worked Example 2

Two large cities need a link that carries enormous amounts of information
for banks, offices and internet providers, all day and night. Which
technology is the natural choice, and why?

- Step 1: The need is very high capacity over a long, fixed route on
  land.
- Step 2: Optical fibre carries information as light pulses with very
  high bandwidth, which suits such backbone links.
- **Answer:** **Optical fibre**, because of its very high bandwidth and
  steady signal over long distances.

### Worked Example 3

During road digging, workers accidentally cut a buried cable, and a whole
town's internet stops, although its satellite television still works.
Explain the difference.

- Step 1: The town's internet arrived through a buried optical fibre
  cable; cutting the fibre broke that path.
- Step 2: Satellite television arrives through space from a satellite,
  so a cut ground cable does not affect it.
- **Answer:** The internet depended on the **optical fibre** that was
  cut, while the television used **satellite** signals that travel
  through space, so only the internet stopped.

```svg-spec
Figure: "Two long-distance carriers" two-panel symbolic diagram.
- Top panel "Satellite communication (উপগ্রহ যোগাযোগ)": a curved Earth
  outline at the bottom with two ground-station dish icons, a satellite
  icon above with solar panels, dashed arrows up from one dish to the
  satellite labelled "Uplink" and down to the other dish labelled
  "Downlink".
- Bottom panel "Optical fibre (অপটিক্যাল ফাইবার)": a thick cable shown in
  cut-away view containing several thin glowing strands, with bright light
  pulses drawn as dots travelling along one strand, labelled "Light
  pulses carry information (আলোর সংকেতে তথ্য)".
- Caption: "Satellite reaches far; fibre carries much (উপগ্রহ দূরে
  পৌঁছায়; ফাইবার বেশি বহন করে)".
- Symbolic icons and arrows only; no pictures of people, no real logos.
```

### Safe Practical Activity (নিরাপদ ব্যবহারিক কাজ)

In your notebook, draw two journeys for a message from your school to a
friend in a distant town: one journey using optical fibre and one using a
satellite. Label each step (device, router, fibre or satellite, friend's
device). Under each drawing, write one strength of that route. **Electrical
safety:** drawing only — never touch, dig near, or pull any real cable,
dish, antenna or outdoor wiring, and stay away from any exposed or damaged
cable you may see; inform an adult instead.

### ⚠ Common Mistakes (সাধারণ ভুল)

- Thinking satellite signals travel through a cable in the sky. They
  travel as radio signals between ground stations and the orbiting
  satellite.
- Believing optical fibre carries electricity like a copper wire. It
  carries **light** pulses inside a glass strand.
- Assuming one technology is best for everything. Satellite wins on
  reach, fibre wins on capacity; real networks combine them.

### Try Yourself (নিজে করো)

1. Which technology carries information as pulses of light through thin
   glass strands?
   **Answer:** Optical fibre.
2. A research ship in the middle of the ocean sends its reports to land.
   Which technology can serve it, and why?
   **Answer:** Satellite communication, because no cable can follow a
   moving ship, while a satellite can relay its signals to a ground
   station.

---

## Chapter Summary and Revision Note (অধ্যায় সারসংক্ষেপ)

- **Computer network (কম্পিউটার নেটওয়ার্ক):** two or more computers and
  devices connected to exchange information and share resources. Its
  parts are the **server** (provides services), **clients** (request
  services), **media** (cable or wireless path), **NIC / LAN card** (each
  computer's doorway), **resources** (shared printer, files, software,
  internet), **users** (people with accounts) and **protocols** (agreed
  communication rules).
- **Types by area (এলাকা অনুযায়ী প্রকার):** **PAN** around one person
  (phone, earphones, watch); **LAN** in a home, lab or building; **MAN**
  across a city or large campus; **WAN** across towns, a country or the
  world. The internet is the largest WAN.
- **Topologies (সংযোগের আকৃতি):** **bus** — all on one main cable, cheap
  but the backbone is a single weak point; **ring** — a closed loop of
  neighbours, orderly but disturbed by one faulty link; **star** — all
  joined to a central device, easy to extend and one cable failure
  affects one computer, but the centre must not fail; **mesh** — many
  routes, most reliable but costly and complex.
- **Uses (ব্যবহার):** sharing information, software and hardware;
  communication by message, email and video call; **cloud computing** —
  storage and software over the internet; **social networks** — people
  connecting and sharing online, to be used respectfully and carefully.
- **Devices (যন্ত্র):** **LAN card / NIC** joins a computer to the network;
  **hub** sends to everyone; **switch** sends only to the addressed
  computer; **router** connects different networks and chooses paths;
  **modem** converts between digital information and line signals.
- **Long-distance carriers (দূরপাল্লার মাধ্যম):** **satellite
  communication** relays signals through an orbiting satellite and
  reaches remote areas without cables; **optical fibre** carries light
  pulses through thin glass strands with very high bandwidth and forms
  the backbone of modern networks.

### Revision Note Table (পুনরালোচনা ছক)

| Topic (বিষয়) | Key point (মূল কথা) | Example (উদাহরণ) |
|---|---|---|
| Network parts | Server serves, client asks, media carries, protocol governs | Lab server, student clients, shared printer |
| PAN | Around one person | Phone + earphones + smartwatch |
| LAN | Home, lab or building | School lab sharing files and printer |
| MAN | A city or large campus | City branches joined together |
| WAN | Towns, country or world | Bank branches nationwide; the internet |
| Bus topology | One main cable for all | Small old network on a backbone |
| Ring topology | Closed loop of neighbours | Messages pass computer to computer |
| Star topology | Central device, own cable each | Lab computers joined to a switch |
| Mesh topology | Many possible routes | Emergency network that must not fail |
| Cloud computing | Storage/software over the internet | Online drive, online document editor |
| Social network | People connect and share online | Class study group |
| Hub | Sends to all connected computers | Announcing to the whole room |
| Switch | Sends only to the addressed computer | Letter handed to the right person |
| Router | Connects networks, chooses paths | Home LAN joined to the internet |
| Modem | Converts digital information and line signals | Provider's box on the line |
| Satellite | Relays through orbit, wide reach | Island school joining online classes |
| Optical fibre | Light pulses in glass, high bandwidth | Backbone links between cities |

### Key Terms of the Chapter (অধ্যায়ের মূল শব্দ)

| English | বাংলা অর্থ | Short meaning |
|---|---|---|
| network | নেটওয়ার্ক | connected computers sharing and communicating |
| server | সার্ভার | computer that provides services |
| client | ক্লায়েন্ট | computer that requests services |
| media | মাধ্যম | cable or wireless path for information |
| NIC / LAN card | নেটওয়ার্ক কার্ড | a computer's doorway to the network |
| resource | সম্পদ | shared printer, files, software or connection |
| user | ব্যবহারকারী | person using the network, usually with an account |
| protocol | প্রোটোকল | agreed rules of communication |
| PAN / LAN / MAN / WAN | ব্যক্তিগত / স্থানীয় / মহানগর / বিস্তৃত নেটওয়ার্ক | network types by area covered |
| topology | টপোলজি | arrangement in which computers are connected |
| cloud computing | ক্লাউড কম্পিউটিং | storage and software provided over the internet |
| social network | সামাজিক নেটওয়ার্ক | online service where people connect and share |
| hub | হাব | central device that sends to everyone |
| switch | সুইচ | central device that sends to the addressed computer |
| router | রাউটার | device joining networks and choosing paths |
| modem | মডেম | device converting digital information and line signals |
| satellite | উপগ্রহ | orbiting relay for communication signals |
| optical fibre | অপটিক্যাল ফাইবার | thin glass strand carrying light pulses |
| bandwidth | ব্যান্ডউইথ | capacity of a link to carry information |

### Memory Trick (মনে রাখার কৌশল)

Remember **"Person, Place, City, World"** for the four network sizes —
PAN, LAN, MAN, WAN (ব্যক্তি, জায়গা, শহর, বিশ্ব). For topologies, remember
**"Bus one road, Ring one loop, Star one centre, Mesh many roads"**
(বাসে একটি রাস্তা, রিংয়ে একটি বৃত্ত, স্টারে একটি কেন্দ্র, মেশে অনেক
রাস্তা). For devices, remember **"Hub tells all, Switch tells one, Router
joins worlds, Modem translates"** (হাব সবাইকে, সুইচ একজনকে, রাউটার
নেটওয়ার্ক যুক্ত করে, মডেম অনুবাদ করে). And for the parts of a network:
**"Client asks, Server serves"** (ক্লায়েন্ট চায়, সার্ভার সেবা দেয়).

---

## Practice Exercises (অনুশীলনী — উত্তরসহ)

1. Define a computer network in one sentence, and name any four of its
   parts.
   **Answer:** A computer network is a group of two or more computers and
   devices connected to exchange information and share resources. Any
   four parts: server, client, media, NIC, resource, user, protocol.
2. In a library, readers' computers open a catalogue stored on one central
   computer. Which is the server and which are the clients?
   **Answer:** The central computer storing and providing the catalogue is
   the server; the readers' computers requesting it are the clients.
3. Classify each network: (a) a phone with a smartwatch; (b) computers in
   one office building; (c) branches of an organisation across one city;
   (d) offices in several countries joined together.
   **Answer:** (a) PAN; (b) LAN; (c) MAN; (d) WAN.
4. A lab uses a star topology. The central switch fails one morning. What
   happens to the lab network, and why?
   **Answer:** The whole lab network stops, because in a star all
   communication passes through the central device; when the centre
   fails, no computer can reach the others.
5. State one advantage and one limitation of a bus topology.
   **Answer:** Advantage: it is simple and needs little cable, so it is
   cheap for a small network. Limitation: if the main backbone cable
   breaks, the whole network stops (and it slows as more computers share
   the one cable).
6. Give two uses of a network in a school, with an example of each.
   **Answer:** Information sharing — the teacher's worksheet opened by the
   whole class from the server. Hardware sharing — one printer serving
   all lab computers. (Software sharing, cloud storage or a class study
   group are also correct.)
7. What is cloud computing? Give one example and one caution for using it.
   **Answer:** Cloud computing is using storage, software or computing
   power provided over the internet from a provider's computers — for
   example, saving documents in an online drive. Caution: it needs an
   internet connection, and accounts and passwords must be kept private
   because the information rests on the provider's computers.
8. Distinguish between a hub and a switch in two sentences.
   **Answer:** A hub sends incoming information to all connected
   computers, so the network stays busy and information is exposed to
   everyone. A switch sends information only to the addressed computer,
   keeping the network freer and more private.
9. A home box joins the family LAN to the internet and also converts
   signals for the provider's line. Name the two device jobs in the box.
   **Answer:** Router (joining networks and directing traffic) and modem
   (converting between digital information and line signals).
10. Why is optical fibre used for the backbone links between cities,
    while satellite links are chosen for a remote island? Answer in two
    or three sentences.
    **Answer:** Optical fibre carries light pulses with very high
    bandwidth, suiting heavy city-to-city traffic where cables can be
    laid. A remote island may have no cable at all, and a satellite can
    relay signals over a huge area without ground cables, so satellite
    communication is chosen there.

---

## MCQ (সঠিক উত্তর ও ব্যাখ্যাসহ)

1. A computer network is best defined as—
   a) computers and devices connected to exchange information and share
   resources b) a single powerful computer c) a room full of computers
   with no connection d) only the internet
   **Answer: a) computers and devices connected to exchange information
   and share resources.** Connection for sharing and communication is
   what makes a network; it need not be the internet.
2. In a network, the computer that provides files and services to others
   is the—
   a) client b) server c) modem d) media
   **Answer: b) server.** The server provides services; clients request
   and use them.
3. The agreed set of rules by which computers communicate is called the—
   a) topology b) bandwidth c) protocol d) resource
   **Answer: c) protocol.** Protocols govern how information is packed,
   addressed, sent and checked.
4. A phone exchanging data with its owner's wireless earphones and
   smartwatch forms a—
   a) LAN b) MAN c) WAN d) PAN
   **Answer: d) PAN.** A Personal Area Network connects one person's
   nearby personal devices.
5. The computers of one school building, sharing files and a printer,
   form a—
   a) LAN b) PAN c) WAN d) MAN
   **Answer: a) LAN.** A Local Area Network covers a limited place such
   as a building.
6. A network joining the branches of an organisation across one city is
   a—
   a) PAN b) MAN c) LAN d) bus
   **Answer: b) MAN.** A Metropolitan Area Network covers a city or large
   campus; "bus" is a topology, not an area type.
7. Which statement about the internet is correct?
   a) It is a LAN b) It is a PAN c) It is the largest WAN, a network of
   networks d) It works without any protocol
   **Answer: c) It is the largest WAN, a network of networks.** It joins
   networks across towns, countries and continents, all following shared
   protocols.
8. In which topology are all computers connected to one main cable?
   a) Star b) Mesh c) Ring d) Bus
   **Answer: d) Bus.** In a bus network every computer hangs from a single
   backbone cable.
9. In a star topology, if one computer's cable is damaged—
   a) only that computer is cut off b) the whole network stops c) all
   computers slow to half speed d) the server shuts down
   **Answer: a) only that computer is cut off.** Each computer has its own
   cable to the centre, so one failure affects one computer.
10. The most reliable topology, because information can take several
    different routes, is—
    a) bus b) mesh c) ring d) star
    **Answer: b) mesh.** Many interlinking routes mean a failed link can
    be bypassed, though mesh is costly and complex.
11. Saving documents in an online drive and opening them from different
    devices is an example of—
    a) bus topology b) hardware sharing c) cloud computing d) a PAN
    **Answer: c) cloud computing.** Storage provided over the internet
    from a provider's computers is a cloud service.
12. A hub differs from a switch because a hub—
    a) joins different networks b) converts line signals c) works without
    cables d) sends information to all connected computers
    **Answer: d) sends information to all connected computers.** A switch
    sends only to the addressed computer.
13. The device that connects different networks and chooses the path for
    information between them is the—
    a) router b) hub c) LAN card d) printer
    **Answer: a) router.** Routers are the junctions linking LANs into
    larger networks and the internet.
14. The main job of a modem is to—
    a) store shared files b) convert between digital information and line
    signals c) print for the whole lab d) choose routes between networks
    **Answer: b) convert between digital information and line signals.**
    Choosing routes is the router's job; storing files is a server's.
15. Optical fibre carries information as—
    a) sound waves in copper b) ink on paper c) pulses of light in thin
    glass strands d) radio signals from orbit
    **Answer: c) pulses of light in thin glass strands.** Radio signals
    from orbit describe satellite communication, not fibre.

---

## Short Questions (ছোট প্রশ্ন — উত্তরসহ)

1. What is the difference between a server and a client?
   **Answer:** A server provides files and services to other computers; a
   client requests and uses those services. (সার্ভার সেবা দেয়, ক্লায়েন্ট
   সেবা নেয়।)
2. Name the four types of network by area, from smallest to largest.
   **Answer:** PAN (around a person), LAN (home or building), MAN (a
   city), WAN (towns, country or the world).
3. What is meant by the topology of a network?
   **Answer:** The arrangement or shape in which the computers of the
   network are connected — for example bus, ring, star or mesh.
   (কম্পিউটারগুলো যেভাবে সাজিয়ে যুক্ত করা হয়, তাই টপোলজি।)
4. Why is a star topology popular in school labs?
   **Answer:** Each computer has its own cable to the centre, so one faulty
   cable affects only one computer, and new computers can be added
   easily.
5. Give two examples of resources shared on a network.
   **Answer:** A shared printer and a shared folder of files. (A shared
   software application or internet connection is also correct.)
6. What is a social network, and how should it be used?
   **Answer:** An online service where people create profiles, connect and
   share messages and media. It should be used respectfully — sharing
   true and helpful material, treating everyone with equal respect,
   never bullying, and keeping private information private.
7. Which device is a computer's "doorway" to the network, and what
   happens without it?
   **Answer:** The LAN card (NIC). Without a working NIC, the computer
   cannot join the network at all.
8. State one strength of satellite communication and one strength of
   optical fibre.
   **Answer:** Satellite communication reaches remote areas without ground
   cables; optical fibre offers very high bandwidth for heavy traffic
   between towns and countries.

---

## Creative Questions (সৃজনশীল প্রশ্ন — পূর্ণ সমাধানসহ)

### Creative Question 1

A new computer lab is set up in a school. Twenty student computers and
one teacher's computer are each connected by their own cable to a central
switch. Worksheets are stored on the teacher's computer, which also
controls printing on the lab's single printer. The lab has no connection
to any other building.

**a) (ক)** What type of network is the lab, judged by the area it covers?
**Solution:** The network covers one room inside one building and is
managed by the school itself. A network covering a limited place such as
a building is a Local Area Network.
**Answer: It is a LAN.**

**b) (খ)** Identify the server, the clients and two resources in this lab,
giving a reason for each.
**Solution:** The teacher's computer stores the worksheets and provides
them, and controls printing, so it is the server. The twenty student
computers request the worksheets and printing, so they are the clients.
The shared worksheet store and the single shared printer are resources,
because many computers use them through the network.
**Answer: Server — the teacher's computer; clients — the twenty student
computers; resources — the shared worksheets and the shared printer.**

**c) (গ)** One morning, the cable of one student computer is found
damaged, but the rest of the class works normally. Explain why, naming
the topology in use.
**Solution:** Every computer has its own cable to the central switch, so
the arrangement is a star topology. In a star, each cable serves only one
computer; a damaged cable therefore cuts off only that computer, while
the others keep their own paths to the centre and work normally.
**Answer: The lab uses a star topology, so one damaged cable affects only
that one computer.**

**d) (ঘ)** The school later wants every classroom in the building to reach
the lab's worksheets, and afterwards wants the lab to join the internet
for online lessons. Explain what changes are needed at each step and
which device becomes essential for the second step.
**Solution:** First, the classrooms can be joined to the same building
network — for example, each room's computers connected through switches
linked together — so the building still forms one larger LAN sharing the
same server and resources. Second, joining the internet means connecting
this LAN to a different, much larger network, the worldwide WAN. The
device that connects different networks and directs traffic between them
is the router, usually combined with a modem for the provider's line.
Accounts and permissions should also be set so that only authorised users
reach the school's files from outside.
**Answer: Join the classrooms into one building LAN through linked
switches; then add a router (commonly with a modem) to connect that LAN
to the internet, with proper user accounts for safety.**

### Creative Question 2

Kamal (a fictional name) runs a small printing and design shop. Three
computers in the shop share one large printer and a folder of customer
designs. Customers often send design files from home, and Kamal stores
finished work in an online drive so that he can open it at the shop or at
home. His sister Rina (a fictional name), who helps with accounts, keeps
the shop's records in an online spreadsheet that both of them can open.

**a) (ক)** Name the kind of network inside the shop, and one resource
shared on it.
**Solution:** The three computers are inside one shop, a limited place,
so they form a Local Area Network. The large printer used by all three
computers (or the shared design folder) is a shared resource.
**Answer: A LAN; the shared printer (or shared design folder) is a
resource.**

**b) (খ)** Kamal opens the same finished design at the shop and at home
without carrying a pen drive. Explain the service he is using and how it
works.
**Solution:** The design is stored in an online drive — storage provided
over the internet from a service provider's computers. This is cloud
computing: the file does not live only on one of Kamal's devices, so any
device where he signs in to his account, with an internet connection, can
open it.
**Answer: He is using cloud computing (online storage), so the file can
be reached from different devices and places through the internet.**

**c) (গ)** Rina and Kamal both open the shop's accounts in an online
spreadsheet, sometimes at the same time from different places. State two
benefits of this arrangement and one caution they must observe.
**Solution:** Benefits: both always see the same latest records without
sending copies back and forth, and either of them can work from wherever
they are, on different devices. Caution: because the records rest on the
provider's computers and are reached through accounts, they must keep
passwords private, share the file only with each other, and be careful on
shared or public computers. An internet connection is also needed to
reach the file.
**Answer: Benefits — one latest copy for both, and access from anywhere;
caution — protect accounts and passwords and share only with authorised
people.**

**d) (ঘ)** The shop grows: Kamal opens a second branch across the city,
and later a third branch in another district. Explain how the network
type changes at each stage and which devices and links become important.
**Solution:** At first, each branch has its own LAN. Joining two branches
across one city into one network makes a MAN, typically using links from
a telecommunication provider and routers at each branch to direct traffic
between the branch LANs and the city link. Adding a branch in another
district spreads the joined network over a large area, so it becomes a
WAN; long-distance links such as optical fibre provided by
telecommunication companies carry the traffic, with routers choosing the
paths. Throughout, switches serve each branch's star network, and user
accounts control who may reach the shared designs and accounts.
**Answer: Branch LANs join into a city MAN, then into a country-wide WAN,
using provider links (often optical fibre) and routers between the
branches.**

### Creative Question 3

A coastal union has several villages on small islands. There is no cable
link between the islands and the district town. The union's health centre
needs to send patient reports to the district hospital, and the island
school wants its students to join online classes with teachers in the
town. In the district town itself, banks, offices and internet providers
exchange very large amounts of information every day through cables laid
along the main roads.

**a) (ক)** Which technology can connect the islands to the district town
without any cable between them?
**Solution:** A communication satellite in orbit can receive signals from
a ground station on an island and relay them down to a ground station in
the district town, covering a very large area without ground cables.
**Answer: Satellite communication.**

**b) (খ)** Explain, step by step, how a patient report travels from the
island health centre to the district hospital using this technology.
**Solution:** The report is prepared on the health centre's computer and
sent through its local network to the island's ground station. The ground
station sends the signal up to the satellite (uplink). The satellite
relays it down to the ground station in the district town (downlink),
which passes it into the town's network and on to the hospital's
computer, where authorised staff open it.
**Answer: Health centre computer → island ground station → uplink to the
satellite → downlink to the town ground station → hospital computer.**

**c) (গ)** The cables along the district town's main roads carry the banks'
and providers' heavy daily traffic. Which technology are these cables
most likely to be, and why is it chosen for this job?
**Solution:** Such backbone cables are most likely optical fibre. Fibre
carries information as light pulses through thin glass strands with very
high bandwidth, so it can carry enormous amounts of information steadily
over long distances — exactly what banks, offices and internet providers
need where cables can be laid and protected.
**Answer: Optical fibre, chosen for its very high bandwidth and steady
signal over long distances.**

**d) (ঘ)** Compare the two technologies for this union: where is each one
the better choice, and what limitation of each must the planners keep in
mind? Suggest how the two can work together.
**Solution:** Satellite communication is the better choice for reaching
the islands, because no cable exists across the water and one satellite
link can serve a wide, remote area; its limitations are that the long
journey to orbit and back can add a small delay and the service can be
costly. Optical fibre is the better choice for the heavy traffic within
and between towns, because of its very high bandwidth; its limitation is
that it must be physically laid and protected, and a cut cable — for
example during road digging — can break the link until technicians repair
it. Together, they form one team: messages from the islands arrive by
satellite at the district town, then travel onward through the town's and
the country's optical fibre backbone to hospitals, schools and offices
everywhere.
**Answer: Satellite for reach to the islands, fibre for capacity on land;
combined, the satellite link feeds into the fibre backbone so the whole
union is connected.**
