# Class 11–12 Information and Communication Technology (English Version)

## Chapter 6: Database Management System

> **Reported textbook pages:** 190–212 *(page range as reported to the Megamind editorial team; treat as unverified until checked against the printed copy in hand)*
> **Status:** Original Megamind study material written in English with Bangla support. This is **not** a translation or copy of any Bangla Version text. All names, institutions, marks, IDs and records used in examples are **fictional** and created only for learning.
> **Privacy promise of this chapter:** Never practise with real personal data. Use invented names and invented numbers only.

---

## Editorial Note

আসসালামু আলাইকুম, প্রিয় শিক্ষার্থী।

Welcome to the final chapter of your ICT book. In the earlier chapters you learned how information travels, how computers count and decide, how web pages are built, and how programs give instructions. Now comes the question every real system must answer: **where does all the information live, and how do we find the right piece of it quickly, correctly and safely?**

That is the job of a database. A college office, a hospital desk, a bank counter, a library, an online shop — all of them depend on organised records. In this chapter you will learn what a database is, how tables, fields and records fit together, how keys connect tables, how sorting and indexing make searching fast, how SQL asks questions to a database, and finally how we protect personal information from misuse.

একটা কথা মনে রেখো: ডেটাবেস শেখা মানে শুধু কমান্ড মুখস্থ করা নয়। আসল দক্ষতা হলো — কোন তথ্য কোথায় রাখবে, কোন তথ্য কার সঙ্গে যুক্ত, আর কোন তথ্য কখনোই অন্যের হাতে দেওয়া যাবে না — এই বিচারবুদ্ধি গড়ে তোলা।

Work through the six lessons in order. Try every SQL example yourself with the fictional data given. At the end of the chapter you will also find a revision table of the whole book and an HSC preparation plan, so this chapter closes both the subject and your exam preparation.

শুভকামনা রইল। — Megamind Editorial Team

---

## Introduction

Imagine a college with two thousand students. Their names, classes, roll numbers, subjects and marks are written in many separate paper registers. When the principal asks, "Show me all Class XII students who scored above 90 in ICT," someone must search page after page. A name may be spelled two ways in two registers. A mark may be corrected in one place but not in another. Paper is slow, and paper disagrees with itself.

A **database** solves this by storing related data in an organised electronic form, and a **Database Management System (DBMS)** is the software that creates, stores, searches, updates and protects that data. Instead of scattered registers, information lives in **tables** made of **fields** (columns) and **records** (rows). Tables are linked by **keys**, so a student's identity is stored once and reused everywhere. **Sorting** arranges records in order, **indexing** makes searching almost instant, and **SQL** — Structured Query Language — is the standard language for asking the database questions and giving it instructions.

But power needs responsibility. A database may hold names, phone numbers, addresses, results, health or financial information. Protecting that personal information — through passwords, access control, encryption and backup — is not an extra topic. It is a core duty of anyone who designs or uses a database.

এই অধ্যায়ের মূল ভাবনা তিনটি শব্দে: **সংগঠন (organisation), সংযোগ (connection), সুরক্ষা (security)।**

### Learning Outcomes

After studying this chapter, you will be able to:

1. Explain what data, information, a database and a DBMS are, and why a DBMS is better than scattered files or paper registers.
2. Identify fields, records, tables, data types and field properties in a given table, and design a simple table for a real-life situation.
3. Compare hierarchical, network and relational database models, and draw a simple entity–relationship (ER) diagram.
4. Distinguish primary, candidate, alternate, composite and foreign keys, and explain one-to-one, one-to-many and many-to-many relationships.
5. Explain sorting, searching and indexing, and predict how an index changes the speed of a query.
6. Write and trace SQL statements using `CREATE TABLE`, `INSERT`, `SELECT`, `WHERE`, `ORDER BY`, `UPDATE`, `DELETE`, aggregate functions, `GROUP BY` and a simple `JOIN`.
7. Describe database security: authentication, authorisation, encryption, backup and recovery, and the ethical duty to protect personal information.
8. Revise all six chapters of the ICT book together and prepare for HSC-style MCQs, short questions and creative questions.

---

## Lesson 1: Database Concepts — Data, Tables, Fields and Records

### Objective

To understand what a database and a DBMS are, and to break any table into its fields, records and data types.

### Key Words

| English | বাংলা অর্থ | Simple meaning |
|---|---|---|
| Data | উপাত্ত / কাঁচা তথ্য | Raw facts, such as a name or a number |
| Database | তথ্যভান্ডার | An organised collection of related data |
| DBMS | ডেটাবেস ব্যবস্থাপনা সফটওয়্যার | Software that manages a database |
| Field | ক্ষেত্র / কলাম | One category of data, shown as a column |
| Record | রেকর্ড / সারি | All data about one person or item, shown as a row |

### Explanation

**Data** are raw facts: `92`, `XI-A`, a name. By itself, `92` tells us little. When data are processed and given context — "Mina Rahman scored 92 in ICT" — they become **information**. A database stores data in such an organised way that useful information can be produced whenever needed.

A **database** is an organised collection of related data stored electronically. A **Database Management System (DBMS)** is the software that lets us create the database, insert and update data, search it, control who may use it, and keep it safe. Well-known DBMS examples include MySQL, Microsoft Access, Oracle Database, Microsoft SQL Server and SQLite. *(Product names are given as general examples; features differ by version — unverified for any specific edition.)*

The building blocks of a relational database are shown below. All data here are **fictional**.

**Table: Student** *(fictional data)*

| StudentID | FullName | ClassName | Marks |
|---|---|---|---|
| 101 | Arif Hossain | XI-A | 86 |
| 102 | Mina Rahman | XI-A | 92 |
| 103 | Tanvir Islam | XI-B | 74 |
| 104 | Sadia Noor | XI-B | 92 |

| Building block | In this table | বাংলা বুঝুন |
|---|---|---|
| Table | The whole `Student` grid | পুরো ছকটাই একটি টেবিল |
| Field (column) | `StudentID`, `FullName`, `ClassName`, `Marks` | প্রতিটি কলাম একটি ফিল্ড |
| Record (row) | One student's full line, e.g. row 102 | প্রতিটি সারি একজন শিক্ষার্থীর রেকর্ড |
| Field value | `92` in Mina Rahman's row | একটি ঘরের মান |
| Field name | `Marks` | কলামের শিরোনাম |

Each field has a **data type** that decides what kind of value it may hold:

| Data type | Holds | Example field |
|---|---|---|
| Text / VARCHAR | Letters and mixed characters | `FullName` |
| Integer / Number | Whole numbers for calculation | `Marks` |
| Decimal / Float | Numbers with fractions | `CGPA` |
| Date / Time | Dates and times | `AdmissionDate` |
| Boolean / Yes-No | True or false | `IsPresent` |

Why use a DBMS instead of separate files or registers?

| Problem with scattered files | How a DBMS helps |
|---|---|
| Same data copied in many places (**redundancy**) | Store once, link everywhere |
| Copies disagree (**inconsistency**) | One update changes the single source |
| Searching is slow | Indexes and queries find records fast |
| Anyone can open the file | Passwords and permissions control access |
| A crash destroys everything | Backup and recovery restore data |

**Bangla Tips:** পরীক্ষায় "field" আর "record" গুলিয়ে ফেলো না। সহজ মনে রাখার উপায়: **Field = কলাম (column), Record = সারি (row)।** একজন শিক্ষার্থীর সব তথ্য এক সারিতে — সেটাই তার record। আর সবার "Marks" এক কলামে — সেটাই একটি field।

### Definition Box

> **Database:** An organised collection of related data stored electronically so that it can be searched, updated and used efficiently.
>
> **DBMS (Database Management System):** Software that creates, stores, retrieves, updates and protects data in a database.
>
> **Field:** A single category of data in a table, represented by a column.
>
> **Record:** A complete set of field values about one person or item, represented by a row.

### Worked Examples

**Example 1 — Identify the parts.**
In the fictional `Student` table above: (a) How many fields and records are there? (b) What is the value of `Marks` in the record where `StudentID = 103`?

**Answer:** (a) There are **4 fields** (`StudentID`, `FullName`, `ClassName`, `Marks`) and **4 records** (one per student). (b) Tanvir Islam's record shows `Marks = 74`.

**Example 2 — Choose data types.**
A fictional library wants fields: `BookID`, `Title`, `Price`, `PurchaseDate`, `IsAvailable`. Suggest a data type for each.

**Answer:** `BookID` — Integer (or Text if codes like `B-101` are used); `Title` — Text; `Price` — Decimal; `PurchaseDate` — Date; `IsAvailable` — Boolean (Yes/No). A phone number, if stored, should be Text, because we never add or average phone numbers and leading zeros must be preserved.

**Example 3 — First SQL look (verified).**
Using the fictional `Student` table, find the names and marks of students scoring at least 85, highest first.

```sql
SELECT FullName, Marks
FROM Student
WHERE Marks >= 85
ORDER BY Marks DESC, FullName ASC;
```

**Verified result:**

| FullName | Marks |
|---|---|
| Mina Rahman | 92 |
| Sadia Noor | 92 |
| Arif Hossain | 86 |

*(This query and its result were executed and checked in SQLite during preparation of this chapter.)*

### Figure (svg-spec)

```svg-spec
Canvas: 800 x 420, white background, no human faces.
Title at top: "Anatomy of a Table (fictional data)".
Draw one table grid with 4 columns (StudentID, FullName, ClassName, Marks)
and 4 data rows using the fictional values from this lesson.
Highlight one full column in light blue with a label arrow: "Field (column)".
Highlight one full row in light orange with a label arrow: "Record (row)".
Circle one cell (92) in red with a label: "Field value".
Header row in deep teal with white bold text; grid lines grey.
Caption below: "Field = column, Record = row."
```

### Safe Practical Task

On paper or in a spreadsheet, design a fictional table for a school science club with at least five fields. Invent **eight completely fictional members** — do not write any real student's name, phone number or address. Label the fields, records and one field value, and write the data type beside each field name.

### ⚠ Common Mistakes

- Calling a column a record and a row a field — remember: field = column, record = row.
- Storing phone numbers or ID codes as numbers, which can delete leading zeros.
- Thinking a database and a DBMS are the same thing: the database is the stored data; the DBMS is the software that manages it.
- Practising with real personal data of classmates. Always invent fictional data.

### Try Yourself

1. A fictional shop table has fields `ProductID, ProductName, Price, Stock`. One row is `501, Notebook, 120, 45`. Name the fields, the record, and the data type of `Price`.
2. Give two reasons a college should use a DBMS instead of separate paper registers.

**Answers:** 1. Fields: `ProductID`, `ProductName`, `Price`, `Stock`. The record is the full row `501, Notebook, 120, 45`. `Price` should be Decimal/Number. 2. Any two of: less redundancy, consistent data, fast searching, controlled access, backup and recovery.

---

## Lesson 2: Database Models and Entity–Relationship Diagrams

### Objective

To compare the main database models and to represent a real situation with entities, attributes and relationships in an ER diagram.

### Key Words

| English | বাংলা অর্থ | Simple meaning |
|---|---|---|
| Model | কাঠামো / নমুনা | The structure used to organise data |
| Entity | সত্তা / বস্তু | A person, place or thing we store data about |
| Attribute | বৈশিষ্ট্য | A property of an entity, like name or marks |
| Relationship | সম্পর্ক | How two entities are connected |
| Relational model | সম্পর্কভিত্তিক মডেল | Data stored in linked tables |

### Explanation

A **database model** is the structure or plan by which data are organised and connected. Three classic models are important for HSC:

| Feature | Hierarchical model | Network model | Relational model |
|---|---|---|---|
| Structure | Tree: parent → children | Graph: records linked in many directions | Tables (rows and columns) linked by keys |
| Relationship | One parent, many children | Many-to-many links possible | One-to-one, one-to-many, many-to-many through keys |
| Flexibility | Rigid; changing structure is hard | Flexible but complex to manage | Flexible, simple to understand and query |
| Example idea | College → Department → Student | Student ↔ Course enrolments web | `Student`, `Course`, `Enrollment` tables |
| Present use | Rare, legacy systems | Rare today | Most widely used model |

আধুনিক প্রায় সব সিস্টেমেই relational model ব্যবহৃত হয়, কারণ টেবিল আকারে তথ্য বোঝা সহজ এবং SQL দিয়ে প্রশ্ন করা সহজ।

Before building tables, designers draw an **entity–relationship (ER) diagram**:

| ER element | Meaning | Fictional example |
|---|---|---|
| Entity | Something we store data about | `Student`, `Course` |
| Attribute | A property of an entity | `FullName`, `Marks`, `CourseName` |
| Key attribute | Attribute that uniquely identifies an entity | `StudentID`, `CourseID` |
| Relationship | Connection between entities | A student *enrolls in* a course |

In a typical ER diagram, entities are rectangles, attributes are ovals, relationships are diamonds, and the key attribute is underlined. A many-to-many relationship such as Student–Course is later converted into a separate linking table (`Enrollment`), as you will see in Lesson 3.

**Bangla Tips:** ER diagram আঁকার সময় প্রথমে নিজেকে প্রশ্ন করো: "আমি কাদের/কীসের তথ্য রাখছি?" — তারাই entity। তারপর "প্রতিটির কী কী জানতে চাই?" — সেগুলো attribute। শেষে "এরা পরস্পরের সঙ্গে কীভাবে যুক্ত?" — সেটাই relationship।

### Definition Box

> **Database model:** The structure used to organise data and define how records are related.
>
> **Relational model:** A model in which data are stored in tables of rows and columns, and tables are linked through common key fields.
>
> **Entity:** A person, object or concept about which data are stored. **Attribute:** a property of an entity. **Relationship:** an association between entities.

### Worked Examples

**Example 1 — Choose the model.**
A college stores students, courses and results, and frequently asks new kinds of questions. Which model suits best, and why?

**Answer:** The **relational model**. Data sit in clear tables, keys link them without duplication, and SQL can answer new questions without redesigning the whole structure.

**Example 2 — Find entities and attributes.**
Fictional situation: "A library lends books to members. Each loan has a date." Identify entities, attributes and the relationship.

**Answer:** Entities: `Member`, `Book`, and the loan event itself. Attributes: Member (`MemberID`, `FullName`), Book (`BookID`, `Title`). Relationship: a member *borrows* a book, with attribute `LoanDate`. Because one member borrows many books and one book is borrowed by many members over time, a separate `Loan` table will hold `MemberID`, `BookID` and `LoanDate`.

**Example 3 — SQL across linked tables (verified).**
Fictional tables `Student`, `Course` and `Enrollment` (data in Lesson 3). List each enrolled student's name with the course name.

```sql
SELECT s.FullName, c.CourseName
FROM Student s
JOIN Enrollment e ON s.StudentID = e.StudentID
JOIN Course c ON e.CourseID = c.CourseID
ORDER BY s.FullName, c.CourseName;
```

**Verified result:**

| FullName | CourseName |
|---|---|
| Arif Hossain | Information Technology |
| Mina Rahman | Information Technology |
| Mina Rahman | Mathematics |
| Tanvir Islam | Mathematics |

*(Executed and checked in SQLite during preparation.)*

### Figure (svg-spec)

```svg-spec
Canvas: 900 x 440, white background, no human faces.
Three panels side by side, each with a small heading.
Panel 1 "Hierarchical": a tree of rounded rectangles, one root at top,
two children below, four leaves below them, connected by straight lines.
Panel 2 "Network": five circles connected by crossing lines forming a web.
Panel 3 "Relational": two small table grids with a double-headed arrow
between matching key columns, labelled "linked by key".
Use teal, orange and slate colours; all labels in a clean sans-serif font.
Caption below: "Three ways to organise data — tables linked by keys are used most today."
```

### Safe Practical Task

Draw an ER diagram on paper for a fictional online course: entities `Learner` and `Lesson`, with at least three attributes each and the key attribute underlined. Use invented names only if you add sample values; never copy a real person's details.

### ⚠ Common Mistakes

- Drawing attributes as entities (e.g. making `Marks` an entity instead of an attribute of a student or result).
- Forgetting to underline or mark the key attribute in an ER diagram.
- Saying the hierarchical model is the most used today — the relational model dominates modern systems.
- Trying to store a many-to-many relationship directly inside one table, creating repeated columns like `Course1, Course2, Course3`.

### Try Yourself

1. In a fictional hospital system, is `PatientName` an entity or an attribute? What is the entity?
2. Why is the relational model easier for beginners than the network model?

**Answers:** 1. `PatientName` is an attribute; the entity is `Patient`. 2. Tables of rows and columns are easy to read, keys make links clear, and SQL provides a standard way to query without navigating complex pointer webs.

---

## Lesson 3: Keys and Relationships Between Tables

### Objective

To identify different kinds of keys and to design one-to-one, one-to-many and many-to-many relationships correctly.

### Key Words

| English | বাংলা অর্থ | Simple meaning |
|---|---|---|
| Primary key | প্রধান চাবি / মূল শনাক্তকারী | Field that uniquely identifies each record |
| Foreign key | বহিরাগত চাবি / সংযোগকারী ক্ষেত্র | Field in one table pointing to another table's primary key |
| Composite key | যৌগিক চাবি | Two or more fields together forming a key |
| Candidate key | সম্ভাব্য চাবি | Any field that could serve as primary key |
| Relationship | সম্পর্ক / সংযোগ | How records in tables are linked |

### Explanation

Two students may share the same name. Names repeat; identity must not. A **key** is a field (or combination of fields) used to identify records and connect tables.

| Key type | Meaning | Fictional example |
|---|---|---|
| Primary key | Uniquely identifies each record; never empty, never duplicated | `StudentID` in `Student` |
| Candidate key | Any field/combination that could be a primary key | `StudentID`; also a unique admission code if one exists |
| Alternate key | A candidate key not chosen as primary | The admission code, if `StudentID` was chosen |
| Composite key | Two or more fields together uniquely identify a record | (`StudentID`, `CourseID`) in `Enrollment` |
| Foreign key | A field in one table that refers to the primary key of another | `StudentID` inside `Enrollment` |

**Table: Course** *(fictional)*

| CourseID | CourseName |
|---|---|
| ICT101 | Information Technology |
| MAT101 | Mathematics |

**Table: Enrollment** *(fictional)*

| StudentID | CourseID |
|---|---|
| 101 | ICT101 |
| 102 | ICT101 |
| 102 | MAT101 |
| 103 | MAT101 |

Here neither `StudentID` alone nor `CourseID` alone is unique in `Enrollment` — Mina (102) appears twice. Together, the pair (`StudentID`, `CourseID`) is unique, so it forms a **composite primary key**. Each column is also a **foreign key** pointing to its parent table. This linking table is how a **many-to-many** relationship is implemented.

| Relationship | Meaning | Fictional example | How it is built |
|---|---|---|---|
| One-to-one (1:1) | One record matches exactly one in the other table | One student ↔ one library card | Same primary key shared, or a unique foreign key |
| One-to-many (1:M) | One record matches many in the other table | One class → many students | Primary key of "one" side placed as foreign key in "many" side |
| Many-to-many (M:N) | Many records match many on both sides | Students ↔ Courses | A separate linking (junction) table with two foreign keys |

**Referential integrity** means a foreign key value must match an existing primary key value: you cannot enroll student 999 if no such student exists. The DBMS enforces this rule and rejects invalid links.

**Bangla Tips:** Primary key মনে রাখো এভাবে: "একজন, একটাই পরিচয়।" যেমন জাতীয় পরিচয় নম্বর সবার আলাদা। Foreign key হলো অন্য টেবিলের দিকে ইশারা করা তীর — নিজের টেবিলে থাকে, কিন্তু পরিচয়টা অন্য টেবিলের।

### Definition Box

> **Primary key:** A field, or combination of fields, that uniquely identifies each record in a table; it cannot be empty or duplicated.
>
> **Foreign key:** A field in one table whose values refer to the primary key values of another table, creating a link between the tables.
>
> **Composite key:** A key made of two or more fields that together uniquely identify a record.

### Worked Examples

**Example 1 — Find the keys.**
In the fictional `Enrollment` table, identify the primary key and the foreign keys.

**Answer:** Primary key: the composite (`StudentID`, `CourseID`). Foreign keys: `StudentID` → `Student.StudentID`, and `CourseID` → `Course.CourseID`.

**Example 2 — Design a 1:M relationship.**
A fictional college has departments and teachers; each teacher belongs to one department, a department has many teachers. Design the tables.

**Answer:** `Department(DepartmentID PK, DepartmentName)` and `Teacher(TeacherID PK, FullName, DepartmentID FK)`. The department's primary key is placed as a foreign key in `Teacher`, the "many" side.

**Example 3 — SQL creating keys (verified syntax).**

```sql
CREATE TABLE Enrollment (
    StudentID INTEGER,
    CourseID TEXT,
    PRIMARY KEY (StudentID, CourseID),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
);
```

**Answer/explanation:** The composite primary key prevents the same student being enrolled twice in the same course. The two foreign keys enforce referential integrity — enrolments can only reference real (here, fictional but existing) students and courses. *(This statement was executed successfully in SQLite during preparation.)*

### Figure (svg-spec)

```svg-spec
Canvas: 900 x 460, white background, no human faces.
Draw three table boxes: "Student" (left), "Enrollment" (centre),
"Course" (right), each showing 2-3 column names with small key icons.
Mark Student.StudentID and Course.CourseID with a gold key symbol and
the label "Primary key".
Draw arrows from Enrollment.StudentID to Student.StudentID and from
Enrollment.CourseID to Course.CourseID, labelled "Foreign key".
Bracket the two Enrollment columns together, labelled "Composite key".
Caption below: "A linking table turns many-to-many into two one-to-many links."
```

### Safe Practical Task

Design fictional tables for a sports club where players join teams and a player may join several teams. Name the tables, mark primary and foreign keys, and state each relationship type. Invent all player names; do not use real classmates' information.

### ⚠ Common Mistakes

- Choosing `FullName` as a primary key — names can repeat and can change spelling.
- Allowing a primary key to be empty (NULL) or duplicated.
- Putting the foreign key on the "one" side of a one-to-many relationship instead of the "many" side.
- Forgetting the linking table for many-to-many, leading to repeated columns and messy data.

### Try Yourself

1. A fictional `Result` table stores one row per student per subject. Suggest its composite primary key.
2. Student 105 is inserted into `Enrollment` but does not exist in `Student`. Which rule is broken?

**Answers:** 1. (`StudentID`, `SubjectID`) — together they identify one result row. 2. Referential integrity: the foreign key points to a non-existent primary key, so the DBMS should reject the insert.

---

## Lesson 4: Sorting, Searching and Indexing

### Objective

To explain how records are sorted and searched, and how an index makes searching dramatically faster.

### Key Words

| English | বাংলা অর্থ | Simple meaning |
|---|---|---|
| Sorting | সাজানো / ক্রমবিন্যাস | Arranging records in a chosen order |
| Ascending | ঊর্ধ্বক্রম | Small to large, A to Z |
| Descending | নিম্নক্রম | Large to small, Z to A |
| Index | সূচক / নির্দেশিকা | A lookup structure that speeds up searching |
| Query | জিজ্ঞাসা / অনুসন্ধান নির্দেশ | A request for data matching conditions |

### Explanation

**Sorting** arranges records by one or more fields, in **ascending** (A→Z, small→large) or **descending** (Z→A, large→small) order. Sorting by marks descending shows toppers first; sorting by name ascending makes a register easy to scan. When two records tie on the first field, a second field breaks the tie — for example, `ORDER BY Marks DESC, FullName ASC`.

**Searching** (querying) selects only records that match conditions: "students of XI-B with marks at least 80." Without help, the DBMS may read every record one by one — a **full table scan**. For four students that is nothing; for four million records it is slow.

An **index** is like the index at the back of a book, or the sorted list in a phone directory: it stores field values in order together with pointers to the records, so the DBMS can jump almost directly to matching rows instead of reading everything. Primary keys are normally indexed automatically; we may add indexes on fields we search often, such as `ClassName` or `FullName`.

| Aspect | Without index | With index |
|---|---|---|
| Search method | Read record after record | Jump through sorted index entries |
| Speed on large tables | Slow | Much faster |
| Extra storage | None | Index takes additional space |
| Insert/update cost | Faster | Slightly slower, index must be maintained |
| Best for | Tiny tables, rare searches | Large tables, frequent searches |

সূচক (index) বইয়ের শেষের নির্ঘণ্টের মতো: পুরো বই না পড়ে সরাসরি পৃষ্ঠায় পৌঁছে যাওয়া যায়। তবে প্রতিটি নতুন তথ্য যোগ হলে সূচকও হালনাগাদ করতে হয় — তাই অপ্রয়োজনীয় অনেক index বানানো ঠিক নয়।

**Bangla Tips:** Sorting আর indexing এক জিনিস নয়। Sorting = ফলাফল কোন ক্রমে দেখাবে। Indexing = খোঁজা কত দ্রুত হবে। পরীক্ষায় এই পার্থক্য প্রায়ই আসে।

### Definition Box

> **Sorting:** Arranging records in ascending or descending order based on one or more fields.
>
> **Index:** A data structure that stores sorted field values with pointers to records, allowing the DBMS to find matching records quickly without scanning the whole table.
>
> **Query:** A request to retrieve or manipulate data according to specified conditions.

### Worked Examples

**Example 1 — Predict the sorted order.**
Sort the fictional `Student` table by `ClassName` ascending, then `Marks` descending. List the names in order.

**Answer:** XI-A first: Mina Rahman (92), Arif Hossain (86). Then XI-B: Sadia Noor (92), Tanvir Islam (74). Order: Mina Rahman, Arif Hossain, Sadia Noor, Tanvir Islam.

**Example 2 — SQL sorting and filtering (verified).**
Show XI-B students scoring at least 80, highest marks first.

```sql
SELECT FullName, Marks
FROM Student
WHERE ClassName = 'XI-B' AND Marks >= 80
ORDER BY Marks DESC;
```

**Verified result:** one row — Sadia Noor, 92. *(Executed in SQLite during preparation; Tanvir Islam's 74 fails the `Marks >= 80` condition.)*

**Example 3 — Create an index (verified syntax).**

```sql
CREATE INDEX idx_student_class ON Student(ClassName);
```

**Answer/explanation:** This builds an index on `ClassName`, so searches like `WHERE ClassName = 'XI-A'` can jump to matching records instead of scanning all rows. The trade-off is extra storage and slightly slower inserts. *(Executed successfully in SQLite during preparation.)*

### Figure (svg-spec)

```svg-spec
Canvas: 900 x 440, white background, no human faces.
Left panel "Without index": a tall stack of record cards with a magnifier
arrow scanning each card one by one from top to bottom, label
"reads every record".
Right panel "With index": a small sorted index list (A, M, S, T) with
arrows jumping directly to one highlighted record card, label
"jumps to the match".
Use teal for cards, orange for the highlighted match, grey arrows.
Caption below: "An index is a shortcut map to records."
```

### Safe Practical Task

Take your fictional science-club table from Lesson 1. On paper, sort the eight invented members by name ascending, then by joining year descending as a tie-breaker. Write which field you would index if the club grew to 5,000 members, and why.

### ⚠ Common Mistakes

- Confusing sorting (display order) with indexing (search speed).
- Creating indexes on every field "just in case" — each index costs storage and slows updates.
- Forgetting a tie-breaker field, so equal values appear in unpredictable order.
- Thinking an index changes the data itself; it only adds a lookup structure.

### Try Yourself

1. Which is faster for finding one student among 100,000 records: a full scan or an indexed search? Why?
2. Write the sort order (fields and directions) for a merit list: highest marks first, alphabetical for equal marks.

**Answers:** 1. The indexed search — it jumps through sorted entries instead of reading every record. 2. `Marks` descending, then `FullName` ascending.

---

## Lesson 5: SQL — Asking Questions to a Database

### Objective

To write correct SQL for creating tables, inserting, selecting, filtering, grouping, updating and deleting data.

### Key Words

| English | বাংলা অর্থ | Simple meaning |
|---|---|---|
| SQL | ডেটাবেসের প্রশ্ন করার ভাষা | Structured Query Language |
| Clause | ধারা / অংশ | A part of an SQL statement, e.g. `WHERE` |
| Aggregate function | সমষ্টিগত ফাংশন | `COUNT`, `SUM`, `AVG`, `MAX`, `MIN` |
| Condition | শর্ত | A test records must pass, e.g. `Marks >= 80` |
| Join | সংযোগ করে মেলানো | Combining rows from related tables |

### Explanation

**SQL (Structured Query Language)** is the standard language for working with relational databases. Its statements fall into groups:

| Group | Purpose | Key commands |
|---|---|---|
| DDL (Data Definition Language) | Define structure | `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE` |
| DML (Data Manipulation Language) | Work with data | `INSERT`, `SELECT`, `UPDATE`, `DELETE` |
| DCL (Data Control Language) | Control permission | `GRANT`, `REVOKE` |

The most used statement is `SELECT`. Its clauses come in a fixed order:

```sql
SELECT   columns          -- what to show
FROM     table            -- where from
WHERE    condition        -- which rows
GROUP BY column           -- group rows for summaries
HAVING   group condition  -- filter groups
ORDER BY column ASC/DESC; -- final order
```

Useful operators and patterns:

| Tool | Meaning | Example |
|---|---|---|
| `=`, `<>`, `<`, `>`, `<=`, `>=` | Comparisons | `Marks >= 80` |
| `AND`, `OR`, `NOT` | Combine conditions | `ClassName='XI-A' AND Marks>80` |
| `BETWEEN` | Range, inclusive | `Marks BETWEEN 80 AND 90` |
| `IN` | Match any in a list | `ClassName IN ('XI-A','XI-B')` |
| `LIKE` with `%` | Pattern matching | `FullName LIKE 'M%'` (starts with M) |
| `IS NULL` | Value is missing | `Marks IS NULL` |

Aggregate functions summarise many rows into one value: `COUNT(*)` counts rows, `SUM` totals, `AVG` averages, `MAX`/`MIN` find extremes. With `GROUP BY`, aggregates are calculated per group — for example, average marks per class.

`UPDATE` changes existing values and `DELETE` removes rows. Both are powerful and dangerous: without a `WHERE` clause they affect **every** row. Professional habit: run a `SELECT` with the same `WHERE` first to preview exactly which rows will change.

**Bangla Tips:** SQL-এ লেখা (text) মান একক উদ্ধৃতিতে রাখতে হয়: `'XI-A'`। সংখ্যার ক্ষেত্রে উদ্ধৃতি লাগে না: `Marks >= 80`। আর প্রতিটি statement শেষে সেমিকোলন `;` দিতে ভুলো না।

### Definition Box

> **SQL:** Structured Query Language — the standard language used to create, query, update and control relational databases.
>
> **Aggregate function:** A function such as `COUNT`, `SUM`, `AVG`, `MAX` or `MIN` that calculates a single result from many rows.
>
> **JOIN:** An operation that combines rows from two or more tables based on a related column, usually a primary key and a foreign key.

### Worked Examples

All examples use the fictional `Student` table from Lesson 1 and were **executed and verified in SQLite** during preparation.

**Example 1 — Create and insert.**

```sql
CREATE TABLE Student (
    StudentID INTEGER PRIMARY KEY,
    FullName TEXT,
    ClassName TEXT,
    Marks INTEGER
);

INSERT INTO Student VALUES (101, 'Arif Hossain', 'XI-A', 86);
INSERT INTO Student VALUES (102, 'Mina Rahman', 'XI-A', 92);
INSERT INTO Student VALUES (103, 'Tanvir Islam', 'XI-B', 74);
INSERT INTO Student VALUES (104, 'Sadia Noor', 'XI-B', 92);
```

**Answer/explanation:** `CREATE TABLE` defines the structure and declares `StudentID` as primary key. Each `INSERT` adds one record; text values are quoted, numbers are not.

**Example 2 — Aggregate with GROUP BY (verified).**
Find how many students are in each class and their average marks.

```sql
SELECT ClassName, COUNT(*) AS Total, AVG(Marks) AS AverageMarks
FROM Student
GROUP BY ClassName
ORDER BY ClassName;
```

**Verified result:**

| ClassName | Total | AverageMarks |
|---|---|---|
| XI-A | 2 | 89.0 |
| XI-B | 2 | 83.0 |

**Example 3 — Update and delete safely (verified).**
Tanvir Islam's marks were recorded wrongly; correct 74 to 90. Then remove the fictional record 104.

```sql
UPDATE Student SET Marks = 90 WHERE StudentID = 103;
DELETE FROM Student WHERE StudentID = 104;
```

**Verified result:** After the update, student 103 shows `Marks = 90`. After the delete, `SELECT COUNT(*) FROM Student;` returns **3**. Note how `WHERE StudentID = ...` limits each change to exactly one record.

### Figure (svg-spec)

```svg-spec
Canvas: 900 x 460, white background, no human faces.
Draw a funnel/flow diagram left to right with five rounded boxes:
"FROM table" -> "WHERE condition" -> "GROUP BY" -> "HAVING" -> "ORDER BY",
with a wide table icon entering on the left and a smaller neat result
table leaving on the right.
Above the funnel, a banner: "SELECT — what to show".
Each box in a different soft colour (teal, blue, green, amber, orange)
with dark text; arrows between boxes.
Caption below: "SQL clauses filter, group and sort step by step."
```

### Safe Practical Task

Using any free SQL practice tool your teacher approves, or on paper, write SQL to: (1) create a fictional `Book` table with `BookID` as primary key; (2) insert three invented books; (3) select books priced under 300, cheapest first. Use invented titles and prices only — never enter real personal information into any online tool.

### ⚠ Common Mistakes

- Forgetting quotes around text: `WHERE ClassName = XI-A` fails; write `'XI-A'`.
- Using `=` with NULL: write `IS NULL`, not `= NULL`.
- Running `UPDATE` or `DELETE` without `WHERE`, changing or deleting every row.
- Putting `ORDER BY` before `WHERE` — clause order is fixed.
- Using `WHERE` to filter groups; group conditions belong in `HAVING`.

### Try Yourself

1. Write SQL to show names of students whose name starts with `M`. *(Hint: `LIKE`.)*
2. Write SQL to find the highest and lowest marks in `Student`.

**Answers:** 1. `SELECT FullName FROM Student WHERE FullName LIKE 'M%';` — verified result: Mina Rahman. 2. `SELECT MAX(Marks), MIN(Marks) FROM Student;` — verified result on the original fictional data: 92 and 74.

---

## Lesson 6: Database Security, Encryption, Privacy — and Whole-Book Revision

### Objective

To protect a database and the personal information inside it, and to revise all six ICT chapters together for HSC preparation.

### Key Words

| English | বাংলা অর্থ | Simple meaning |
|---|---|---|
| Authentication | পরিচয় যাচাই | Proving who you are, e.g. password login |
| Authorisation | অনুমতি নির্ধারণ | Deciding what a verified user may do |
| Encryption | সংকেতায়ন / গোপন রূপান্তর | Scrambling data so only key-holders can read it |
| Backup | সংরক্ষিত অনুলিপি | A copy kept for recovery after loss |
| Privacy | ব্যক্তিগত গোপনীয়তা | A person's right to control their own information |

### Explanation

A database often holds the most sensitive information of an institution: names, addresses, phone numbers, results, health or financial records. **Personal information must be protected strongly** — legally, ethically and practically. A leak can lead to fraud, harassment, identity theft and loss of trust.

Security works in layers:

| Layer | What it does | Fictional example |
|---|---|---|
| Authentication | Verifies identity | Teacher logs in with ID and strong password; two-factor code |
| Authorisation | Limits actions by role | Students can view own results; only office staff can edit marks |
| Encryption | Makes stored/transmitted data unreadable without a key | Passwords stored as hashes; data sent over HTTPS |
| Backup & recovery | Restores data after crash, deletion or attack | Daily backup kept separately; restore tested |
| Audit trail | Records who did what and when | Log shows which account changed a mark |
| Physical & software care | Locks, updates, anti-malware, firewall | Server room locked; software patched |

**Encryption** transforms readable data (**plaintext**) into scrambled form (**ciphertext**) using a key; only someone with the correct key can reverse it. In **symmetric** encryption the same key locks and unlocks; in **asymmetric** (public-key) encryption a public key locks and a private key unlocks. Passwords should never be stored as plain text — systems store a one-way **hash** instead, so even staff cannot read users' passwords.

Good privacy practice for students and institutions:

- Collect only the personal data truly needed (**data minimisation**).
- Never share passwords; use long, unique passwords and two-factor authentication where available.
- Never post or forward someone else's phone number, address, result or photo without permission.
- Practise and experiment only with **fictional data** — as this chapter has done throughout.
- Report suspicious messages or data leaks to a teacher or authority instead of forwarding them.

মনে রেখো: অন্যের ব্যক্তিগত তথ্য তার সম্পদ। অনুমতি ছাড়া তা ছড়িয়ে দেওয়া শুধু অনৈতিক নয়, অনেক ক্ষেত্রে আইনত দণ্ডনীয়ও হতে পারে। *(আইনের বিস্তারিত বিধান যাচাই ছাড়া এখানে উল্লেখ করা হয়নি — unverified detail omitted.)*

**Bangla Tips:** Authentication আর authorisation আলাদা: প্রথমটা "তুমি কে?" দ্বিতীয়টা "তুমি কী করতে পারবে?" পরীক্ষায় এই পার্থক্য উদাহরণসহ লিখলে পূর্ণ নম্বর পাওয়া সহজ।

### Definition Box

> **Encryption:** The process of converting readable data into a coded form that can only be read by someone possessing the correct key.
>
> **Authentication:** Verifying the identity of a user. **Authorisation:** Determining what an authenticated user is permitted to do.
>
> **Backup:** A copy of data stored separately so it can be restored after loss, damage or attack.

### Worked Examples

**Example 1 — Layer the defences.**
A fictional college result database is accessed by students, teachers and office staff. Design access rules.

**Answer:** Authentication: unique ID + strong password (+ two-factor for staff). Authorisation: students `SELECT` only their own results; teachers enter marks for their subjects; office staff manage enrolments; only the administrator can `DROP` tables. Encryption: passwords hashed, connection over HTTPS. Backup: automatic daily backup stored separately, restore tested each term. Audit: every mark change logged with account and time.

**Example 2 — SQL permission control (concept).**
Grant a fictional teacher account permission to read and update marks, but not to delete records.

```sql
GRANT SELECT, UPDATE ON Student TO teacher_account;
REVOKE DELETE ON Student FROM teacher_account;
```

**Answer/explanation:** `GRANT` gives named permissions; `REVOKE` removes them. This is DCL — Data Control Language. *(Exact syntax varies between DBMS products; treat product-specific details as unverified and check your system's manual.)*

**Example 3 — Spot the privacy failure.**
A fictional student screenshots the class result sheet — including everyone's phone numbers — and posts it in a public group "to help friends." Identify the failures and the correct action.

**Answer:** Failures: sharing others' personal data without consent; exposing phone numbers publicly (risk of spam, fraud, harassment); no need to publish the whole sheet. Correct action: remove the post immediately, inform the class teacher, and share results only through the official private channel where each student sees only their own information.

### Figure (svg-spec)

```svg-spec
Canvas: 900 x 460, white background, no human faces.
Centre: a cylinder database icon with a padlock symbol on it.
Around it, five shield-shaped badges connected by lines, labelled:
"Authentication", "Authorisation", "Encryption", "Backup", "Audit log".
Outside the ring, three simple threat arrows (labelled "weak password",
"unauthorised access", "data loss") stopped at the shield ring.
Colours: deep teal database, gold padlock, soft blue shields, red threat arrows.
Caption below: "Security is layers — no single lock is enough."
```

### Safe Practical Task

Write a one-page "Privacy Pledge" for your class: five rules for handling personal information, each with a fictional example of doing it right. Do not include any real phone number, address or result in your pledge.

### ⚠ Common Mistakes

- Sharing passwords "because we are friends" — accounts must stay personal.
- Storing or sending passwords as plain text instead of hashing/encryption.
- Keeping the only backup on the same device as the original data.
- Collecting extra personal data "just in case" — collect the minimum needed.
- Practising database tasks with real classmates' information.

### Try Yourself

1. A user logs in correctly but cannot delete records. Which concept allowed the login, and which blocked the deletion?
2. Why is a backup kept on the same computer as the database a weak backup?

**Answers:** 1. Authentication allowed the login; authorisation blocked the deletion. 2. One crash, theft or ransomware attack can destroy both copies together; a separate location survives.

---

### Whole-Book Revision: All Six Chapters at a Glance

This is the final chapter of the book, so use the table below to revise the complete ICT syllabus together. *(Chapter titles follow the standard HSC ICT structure as reported to the editorial team; verify against your printed copy — unverified until checked.)*

| Chapter | Core theme | Must-know topics | Typical HSC focus |
|---|---|---|---|
| 1. Information and Communication Technology: World and Bangladesh Perspective | ICT in society | Global village, virtual reality, AI, robotics, biometrics, bioinformatics, nanotechnology, ICT in Bangladesh | Concept-based MCQ + creative questions on technology use |
| 2. Communication Systems and Networking | How data travels | Bandwidth, transmission media, topology, LAN/MAN/WAN, OSI/TCP-IP ideas, cloud computing | Compare topologies/media; scenario-based networking questions |
| 3. Number Systems and Digital Devices | How computers count and decide | Binary/octal/hexadecimal conversion, signed numbers, Boolean algebra, logic gates, encoders/decoders, adders | Calculation-heavy MCQ and creative questions — practise daily |
| 4. Introduction to Web Design and HTML | Building web pages | HTML tags, lists, tables, links, images, forms, website structure | Write/identify HTML code; design a page from a scenario |
| 5. Programming Language | Giving instructions | Algorithm, flowchart, C programming basics, variables, conditions, loops, arrays, functions | Trace code output; write small programs |
| 6. Database Management System | Organising and protecting data | Tables, keys, relationships, sorting/indexing, SQL, security and encryption | Design tables, write SQL, explain keys and security |

**How the chapters connect:** Chapter 1 shows *why* ICT matters; Chapter 2 moves data between places; Chapter 3 explains the digital foundation; Chapter 4 presents information on the web; Chapter 5 processes information with programs; Chapter 6 stores and protects information. A real system — such as an online result portal — uses all six together: a database (Ch. 6) behind a web page (Ch. 4), running programs (Ch. 5), over a network (Ch. 2), on digital devices (Ch. 3), serving society (Ch. 1).

### HSC Preparation Plan

| Stage | What to do | Time guide |
|---|---|---|
| 1. Concept pass | Read each chapter's summary and definition boxes; list weak topics | 2 days |
| 2. Calculation drill | Number conversions, Boolean simplification, gate outputs (Ch. 3) | 30 min daily |
| 3. Code drill | Trace C programs (Ch. 5), write HTML snippets (Ch. 4), write SQL (Ch. 6) | 30 min daily |
| 4. MCQ practice | Timed sets; mark every wrong answer with the reason | Alternate days |
| 5. Creative questions | Practise stimulus-based questions: knowledge, comprehension, application, higher-order parts | 2 per sitting |
| 6. Full revision | Re-read this chapter's summary, key terms and the whole-book table | Final 2 days |

পরীক্ষার হলে: প্রশ্ন ভালো করে পড়ো, উদ্দীপকের তথ্য উত্তরেই ব্যবহার করো, SQL/কোড লিখলে প্রতিটি লাইনের কাজ বোঝা যায় এমনভাবে সাজাও, আর ব্যক্তিগত তথ্য সুরক্ষার প্রশ্নে সবসময় সম্মতি (consent) ও ন্যূনতম তথ্য সংগ্রহের কথা উল্লেখ করো।

---

## Chapter Summary

- **Data** are raw facts; processed data with context become **information**.
- A **database** is an organised electronic collection of related data; a **DBMS** is the software that manages it.
- In a table, a **field** is a column, a **record** is a row, and each field has a **data type**.
- The **relational model** — tables linked by keys — is the most widely used database model; hierarchical and network models are older structures.
- An **ER diagram** shows entities, attributes and relationships before tables are built.
- A **primary key** uniquely identifies each record; a **foreign key** links tables; a **composite key** uses two or more fields together.
- Relationships are **one-to-one**, **one-to-many** or **many-to-many**; many-to-many needs a linking table.
- **Sorting** decides display order; **indexing** speeds up searching at the cost of storage and update time.
- **SQL** creates structures (DDL), manipulates data (DML) and controls permissions (DCL). `SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY` is the core query pattern.
- **Security** is layered: authentication, authorisation, encryption, backup and audit. Personal information must be collected minimally, shared only with consent, and practised with fictional data only.

## Revision Checklist

Tick each item only when you can explain it aloud without looking:

- [ ] Field vs record vs table, with an example
- [ ] Three database models compared in a table
- [ ] ER diagram: entity, attribute, key attribute, relationship
- [ ] Primary, candidate, alternate, composite and foreign keys
- [ ] 1:1, 1:M and M:N relationships and how each is built
- [ ] Sorting vs indexing; advantages and costs of an index
- [ ] SQL clause order and common operators (`AND`, `BETWEEN`, `IN`, `LIKE`)
- [ ] Aggregate functions with `GROUP BY`
- [ ] Safe `UPDATE`/`DELETE` with `WHERE`
- [ ] Authentication vs authorisation; encryption; backup; privacy duties

## Key Terms

| Term | বাংলা | One-line meaning |
|---|---|---|
| Database | তথ্যভান্ডার | Organised collection of related data |
| DBMS | ডেটাবেস ব্যবস্থাপনা সফটওয়্যার | Software managing a database |
| Field | ক্ষেত্র | A column; one category of data |
| Record | রেকর্ড | A row; data about one item |
| Primary key | প্রধান চাবি | Unique identifier of each record |
| Foreign key | সংযোগকারী ক্ষেত্র | Field referring to another table's primary key |
| Composite key | যৌগিক চাবি | Key of two or more fields together |
| Index | সূচক | Lookup structure for fast searching |
| Query | অনুসন্ধান নির্দেশ | Request for data matching conditions |
| SQL | ডেটাবেসের ভাষা | Structured Query Language |
| Encryption | সংকেতায়ন | Scrambling data so only key-holders can read it |
| Backup | সংরক্ষিত অনুলিপি | Separate copy for recovery |
| Privacy | ব্যক্তিগত গোপনীয়তা | Right to control one's own information |

## Exam Tips

1. **Draw the table.** For any database scenario, first sketch tables with fields and mark PK/FK — half the answer becomes obvious.
2. **Name the relationship type** (1:1, 1:M, M:N) and say where the foreign key goes.
3. **Write SQL in clause order** and quote text values; end with a semicolon.
4. **Preview before you change:** mention checking rows with `SELECT` before `UPDATE`/`DELETE` — examiners reward safe practice.
5. **Security answers need layers:** authentication + authorisation + encryption + backup, plus consent and data minimisation for privacy.
6. **Never use real personal data** in examples — invent fictional names and numbers, and say they are fictional.

---

## Practice Exercises (10)

Use fictional data only in every answer.

1. Design a table for a fictional pharmacy's medicine stock with six fields; mark the primary key and data types.
2. A fictional `Member` table and `Book` table are linked by loans. Draw the ER diagram and name the relationship type.
3. Explain, with a fictional example, why `FullName` is a poor primary key.
4. A table stores exam results: one row per student per subject per term. Suggest a composite primary key and justify it.
5. Sort these fictional marks descending with name as tie-breaker: (Rahim, 88), (Karim, 95), (Jamal, 88), (Selim, 70). *(All names fictional.)*
6. Write SQL to create a fictional `Course` table with `CourseID` as primary key and insert two invented courses.
7. Write SQL to list fictional students of class XI-A with marks between 80 and 90, highest first.
8. Write SQL to find the average marks of each class in the fictional `Student` table.
9. A fictional school wants teachers to view but not delete results. Write the permission idea in SQL-like form and name the language group (DDL/DML/DCL).
10. Write five privacy rules for a fictional college result portal, each with a one-line justification.

**Hints:** 5. Karim 95, Jamal 88, Rahim 88, Selim 70 (alphabetical tie-break). 7. Use `WHERE ClassName='XI-A' AND Marks BETWEEN 80 AND 90 ORDER BY Marks DESC`. 8. `AVG(Marks)` with `GROUP BY ClassName`. 9. `GRANT SELECT ...` — DCL.

---

## MCQ Practice (15)

Choose the correct answer. Answers with explanations follow the questions.

**1.** Which software creates, stores, searches and protects a database?
a) Spreadsheet only  b) DBMS  c) Web browser  d) Operating system kernel

**2.** In a table, a column is called a —
a) field  b) record  c) tuple set  d) database

**3.** Which field is the best primary key for a student table?
a) FullName  b) ClassName  c) StudentID  d) Marks

**4.** A foreign key is a field that —
a) is always empty  b) sorts the table  c) encrypts data  d) refers to another table's primary key

**5.** Students and courses have which relationship, if a student takes many courses and a course has many students?
a) One-to-one  b) Many-to-many  c) One-to-many only  d) No relationship

**6.** A many-to-many relationship is implemented by —
a) a linking table with two foreign keys  b) deleting one table  c) repeating columns Course1, Course2  d) removing all keys

**7.** The main purpose of an index is to —
a) change data values  b) print the table  c) speed up searching  d) replace the primary key

**8.** Which SQL clause filters rows by a condition?
a) `ORDER BY`  b) `WHERE`  c) `GROUP BY`  d) `SELECT`

**9.** Which statement removes rows from a table?
a) `INSERT`  b) `CREATE`  c) `GRANT`  d) `DELETE`

**10.** `SELECT AVG(Marks) FROM Student;` returns —
a) the average of all marks  b) the highest mark  c) the number of students  d) sorted marks

**11.** Text values in SQL conditions are written —
a) in brackets  b) without any marks  c) in single quotes  d) in capital letters only

**12.** Verifying a user's identity at login is called —
a) authorisation  b) authentication  c) encryption  d) indexing

**13.** Encryption protects data by —
a) scrambling it so only key-holders can read it  b) deleting it  c) sorting it  d) copying it many times

**14.** Which is the safest practice for class database exercises?
a) Use real phone numbers  b) Share passwords with friends  c) Use fictional data only  d) Post results publicly

**15.** `UPDATE Student SET Marks = 90;` without `WHERE` will —
a) update one student  b) fail always  c) update no rows  d) set every student's marks to 90

### MCQ Answer Key with Explanations

| Q | Answer | Explanation |
|---|---|---|
| 1 | **b** | A DBMS manages creation, storage, search and protection of a database. |
| 2 | **a** | A column is a field; a row is a record. |
| 3 | **c** | `StudentID` is unique and stable; names, classes and marks repeat. |
| 4 | **d** | A foreign key points to the primary key of another table, linking them. |
| 5 | **b** | Many students ↔ many courses is many-to-many. |
| 6 | **a** | A linking (junction) table with two foreign keys implements M:N. |
| 7 | **c** | An index is a lookup structure that speeds up searching. |
| 8 | **b** | `WHERE` filters rows; `ORDER BY` sorts, `GROUP BY` groups. |
| 9 | **d** | `DELETE` removes rows; `INSERT` adds, `CREATE` defines, `GRANT` permits. |
| 10 | **a** | `AVG` is the aggregate function for average. |
| 11 | **c** | Text literals use single quotes, e.g. `'XI-A'`. |
| 12 | **b** | Authentication = proving identity; authorisation = permissions after login. |
| 13 | **a** | Encryption scrambles plaintext into ciphertext readable only with the key. |
| 14 | **c** | Fictional data protects real people's privacy during practice. |
| 15 | **d** | Without `WHERE`, `UPDATE` affects every row — a classic danger. |

*(Answer distribution: a = 4, b = 4, c = 4, d = 3.)*

---

## Short Questions (8) with Model Answers

**1. What is the difference between data and information?**
Data are raw facts (e.g. `92`); information is data processed with context ("Mina scored 92 in ICT") so it becomes meaningful for decisions.

**2. Why is a DBMS better than separate files for a college office?**
It reduces redundancy and inconsistency, searches quickly through indexes and queries, controls access by permission, and supports backup and recovery.

**3. Distinguish primary key and foreign key.**
A primary key uniquely identifies each record in its own table and cannot be empty or duplicated. A foreign key sits in one table and refers to another table's primary key to create a link; it may repeat.

**4. What is a composite key? Give an example.**
A key made of two or more fields that together uniquely identify a record — e.g. (`StudentID`, `CourseID`) in a fictional `Enrollment` table.

**5. Sorting and indexing are not the same. Explain.**
Sorting arranges output in ascending/descending order. Indexing builds a lookup structure so the DBMS finds matching records faster without scanning every row.

**6. Write SQL to show fictional students scoring at least 90, name and marks only.**
`SELECT FullName, Marks FROM Student WHERE Marks >= 90;`

**7. Authentication vs authorisation — explain with an example.**
Authentication verifies identity (logging in with ID and password). Authorisation decides permissions (a student may view own results but cannot edit marks).

**8. Why must personal information in a database be protected strongly?**
Leaks can cause fraud, identity theft, harassment and loss of trust. Protection through consent, data minimisation, access control, encryption and backup is a legal and ethical duty. *(Specific legal provisions are not detailed here — unverified.)*

---

## Creative Questions (3) with Full Answers

### Creative Question 1

**Stimulus:** A fictional college, "Green Valley College," keeps student information in paper registers in three offices. Names are spelled differently in different registers, searching for one student takes a long time, and anyone entering an office can read the registers. The principal wants a computerised system. *(Institution and situation are fictional.)*

a) What is a database?
b) Explain why the paper-register system creates inconsistency.
c) Design suitable tables with primary and foreign keys for students, classes and results.
d) Analyse how the new system should protect students' personal information.

**Model answer:**

a) A database is an organised collection of related data stored electronically so it can be searched, updated and used efficiently, managed by DBMS software.

b) The same student's data are copied into three registers. When a correction is made in one register but not the others, the copies disagree — this is inconsistency caused by redundancy. Different spellings of one name make searching and matching records unreliable.

c) Suggested design (fictional): `Class(ClassID PK, ClassName)`; `Student(StudentID PK, FullName, ClassID FK)`; `Result(StudentID FK, SubjectID FK, Marks, PK = (StudentID, SubjectID))` with `Subject(SubjectID PK, SubjectName)`. One class has many students (1:M, foreign key in `Student`); students and subjects are many-to-many through `Result`. Each fact is stored once, so one update keeps everything consistent.

d) Protection must be layered. Authentication: unique accounts with strong passwords, two-factor for staff. Authorisation: students see only their own results; teachers enter marks for their subjects; only office staff manage enrolments. Encryption: passwords hashed, data transmitted securely. Backup: regular separate backups with tested recovery. Privacy practice: collect only needed data, share nothing without consent, log who changes marks, and train staff never to post personal information publicly. Together these layers protect students from fraud, harassment and loss of trust.

### Creative Question 2

**Stimulus:** A fictional library system has tables `Member(MemberID, FullName)`, `Book(BookID, Title, Price)` and `Loan(MemberID, BookID, LoanDate)`. The librarian wants: (i) books cheaper than 300, cheapest first; (ii) the number of loans per member; (iii) to correct a wrongly entered price safely. *(All data fictional.)*

a) Which key type is (`MemberID`, `BookID`, `LoanDate`) in `Loan` if a member may borrow the same book again on another date?
b) Why is `Loan` needed as a separate table?
c) Write SQL for (i) and (ii).
d) Explain the safe method for (iii) and what could go wrong without it.

**Model answer:**

a) It is a **composite primary key**: no single field is unique, but the combination identifies one loan event.

b) Members and books are many-to-many: one member borrows many books, one book is borrowed by many members over time. A linking table `Loan` with two foreign keys implements this without repeating columns or duplicating member/book data, and it can hold loan-specific data such as `LoanDate`.

c) (i)
```sql
SELECT Title, Price
FROM Book
WHERE Price < 300
ORDER BY Price ASC;
```
(ii)
```sql
SELECT MemberID, COUNT(*) AS TotalLoans
FROM Loan
GROUP BY MemberID
ORDER BY MemberID;
```

d) First preview the exact row with `SELECT ... WHERE BookID = ...`, confirm it is the intended book, then run `UPDATE Book SET Price = correct_value WHERE BookID = ...`, and verify with another `SELECT`. Without the `WHERE` clause, the update would set **every** book's price to the same value, destroying the catalogue. A recent backup would then be the only recovery path — which is why backups and careful `WHERE` clauses are both essential.

### Creative Question 3

**Stimulus:** A fictional online result portal becomes popular. To "help everyone," a student admin posts a screenshot containing all students' names, results and phone numbers in a public group. Within a day, several students receive fraud calls. The college also discovers its database password was shared among five people and no backup exists. *(Situation is fictional.)*

a) What is encryption?
b) Explain how the screenshot harmed students' privacy.
c) Identify the security failures in the college's system, layer by layer.
d) Propose a complete recovery and prevention plan, connecting it to your whole ICT course.

**Model answer:**

a) Encryption is converting readable data (plaintext) into scrambled form (ciphertext) using a key, so only someone with the correct key can read it.

b) Phone numbers and results are personal information. Publishing them without consent exposed students to fraud calls, spam and possible identity misuse. The students lost control over their own information — a direct violation of privacy, even though the intention was to "help."

c) Failures by layer: **Authentication** — one shared password, so actions cannot be traced to a person. **Authorisation** — a student admin had excessive power to view and export everyone's data. **Encryption/protection in use** — sensitive data could be screenshot and shared without restriction or watermark/audit. **Backup** — no backup, so any crash or attack would destroy records. **Privacy practice** — data shared publicly without consent; more data exposed than necessary.

d) Recovery and prevention plan: immediately remove the post, inform affected students and guardians, reset all passwords, and issue individual accounts with strong passwords and two-factor authentication for staff. Restrict permissions by role (students see only own results), hash stored passwords, use encrypted connections, enable audit logs, and start automatic separate backups with tested restore. Train students and staff on consent and data minimisation, and practise only with fictional data. This connects the whole course: the portal is a web page (Chapter 4) running programs (Chapter 5) over a network (Chapter 2) on digital devices (Chapter 3), serving society (Chapter 1) — and Chapter 6's database design and security decide whether that service is trustworthy.

---

## Final Note for the Learner

You have reached the end of the ICT book. Databases are where information lives; security is how we honour the people that information belongs to. Revise with the whole-book table, practise SQL and calculations daily, and enter the HSC hall calm and prepared.

আসসালামু আলাইকুম — আল্লাহ তোমার পরিশ্রম কবুল করুন, সফলতা দান করুন।

*— Megamind Editorial Team. Original study material; all examples fictional; reported page range and chapter-title details marked unverified where noted. Not for upload or publication without editorial approval.*
