# Class 11–12 Information and Communication Technology (English Version)
## Chapter 3: Number Systems and Digital Devices

> Reported pages: 79–113. Page range as reported to the writer; not independently verified against a printed copy — **unverified**.

### Editorial Note

আসসালামু আলাইকুম। প্রিয় শিক্ষার্থী, এই অধ্যায়টি Megamind-এর জন্য মৌলিকভাবে লেখা হয়েছে। ব্যাখ্যা ইংরেজিতে, সঙ্গে বাংলা সহায়তা দেওয়া হয়েছে যাতে কঠিন ধারণা সহজে বোঝা যায়। সব উদাহরণের সংখ্যা ও হিসাব আলাদাভাবে যাচাই করা হয়েছে। বইয়ের হুবহু অনুবাদ বা কপি এখানে নেই — নিজের ভাষায়, নিজের উদাহরণে শেখো।

### Introduction

A computer does not store letters, pictures or sounds directly. Inside the machine everything becomes patterns of two states: **OFF (0)** and **ON (1)**. Number systems tell us how to write values with different sets of symbols, codes such as BCD, ASCII and Unicode tell us how to represent digits and characters, Boolean algebra gives the rules for logical decisions, and logic gates, adders, encoders, decoders and flip-flops are the building blocks that turn those rules into real digital devices.

বাংলা সহায়তা: কম্পিউটারের ভেতরে সবকিছু 0 আর 1 দিয়ে প্রকাশ করা হয়। এই অধ্যায়ে শিখবে কীভাবে সংখ্যা রূপান্তর করতে হয়, অক্ষরকে কোডে বদলাতে হয় এবং গেট দিয়ে হিসাব ও সিদ্ধান্তের সার্কিট বানাতে হয়।

### Learning Outcomes

After completing this chapter, you will be able to:

1. Convert integers and fractions among decimal, binary, octal and hexadecimal systems.
2. Represent signed numbers using 2's complement and perform subtraction by addition.
3. Explain BCD, ASCII and Unicode and encode simple data with them.
4. Apply Boolean laws and De Morgan's theorems to simplify logic expressions.
5. Draw truth tables and symbols for basic, universal and special logic gates.
6. Build half adders and full adders and add binary numbers correctly.
7. Explain the working of encoders and decoders with truth tables.
8. Describe SR, JK, D and T flip-flops and distinguish combinational from sequential circuits.

---

## Lesson 1: Number Systems and Conversion

### Objective
To identify the base of a number system and convert values accurately among decimal, binary, octal and hexadecimal, including fractions.

### Key Words
| Word | বাংলা অর্থ |
|---|---|
| Base / Radix | ভিত্তি — কতটি চিহ্ন ব্যবহার হয় |
| Binary | দ্বিমিক — 0 ও 1 ভিত্তিক |
| Octal | অষ্টমিক — 0 থেকে 7 ভিত্তিক |
| Hexadecimal | ষোড়শিক — 0–9 ও A–F ভিত্তিক |
| Positional value | স্থানীয় মান — অবস্থান অনুযায়ী মান |

### Explanation

A **positional number system** gives each digit a value according to its position. The number of different symbols is the **base**.

| System | Base | Symbols | Example |
|---|---|---|---|
| Decimal | 10 | 0–9 | (45)₁₀ |
| Binary | 2 | 0, 1 | (101101)₂ |
| Octal | 8 | 0–7 | (55)₈ |
| Hexadecimal | 16 | 0–9, A=10, B=11, C=12, D=13, E=14, F=15 | (2D)₁₆ |

**To decimal:** multiply each digit by base raised to its position power and add.
**From decimal (integer):** repeatedly divide by the new base and read remainders upward.
**Fraction to binary:** repeatedly multiply the fractional part by 2 and read the integer parts downward.
**Binary ↔ octal:** group bits in threes from the point. **Binary ↔ hexadecimal:** group bits in fours.

| Conversion shortcut | Group size | Reason |
|---|---|---|
| Binary → Octal | 3 bits | 2³ = 8 |
| Binary → Hexadecimal | 4 bits | 2⁴ = 16 |

### Bangla Tips
ভাগশেষ (remainder) সবসময় **নিচ থেকে উপরে** পড়বে পূর্ণসংখ্যার ক্ষেত্রে; ভগ্নাংশের ক্ষেত্রে গুণের পূর্ণ অংশ পড়বে **উপর থেকে নিচে**। এই দুটি উল্টে ফেললেই উত্তর ভুল হয়।

### Definition Box
> **Base (radix):** The total number of distinct symbols used in a positional number system. Decimal base = 10, binary base = 2.

### Worked Examples

**Example 1.** Convert (45)₁₀ to binary, octal and hexadecimal.
45 ÷ 2 remainders upward give **101101**, so (45)₁₀ = (101101)₂. Group in threes: 101 101 = 5 5 → (55)₈. Group in fours: 0010 1101 = 2 D → (2D)₁₆.
Check: 32+8+4+1 = 45; 5×8+5 = 45; 2×16+13 = 45. ✔

**Example 2.** Convert (1101.101)₂ to decimal.
Integer part: 8+4+0+1 = 13. Fraction: 1×2⁻¹ + 0×2⁻² + 1×2⁻³ = 0.5 + 0 + 0.125 = 0.625.
Answer: **(13.625)₁₀**. ✔

**Example 3.** Convert (7B)₁₆ to decimal, octal and binary.
7×16 + 11 = 112 + 11 = **123**. Binary: 7=0111, B=1011 → 1111011₂. Octal grouping: 1 111 011 = 1 7 3 → (173)₈.
Check: 1×64 + 7×8 + 3 = 64+56+3 = 123. ✔

```svg-spec
Title: Positional value of binary 101101
Canvas: 800x260, white background
Elements: six rounded boxes in a row labelled 1 0 1 1 0 1; below each box power labels 2^5 2^4 2^3 2^2 2^1 2^0 and values 32 0 8 4 0 1; arrows from boxes to value labels; sum badge at right "= 45"
Style: symbolic diagram only, blue boxes, dark text, no photograph
Alt text: Binary digits with place values adding to forty-five
```

### Safe Practical Task
On paper, write your roll number in decimal, then convert it to binary, octal and hexadecimal. Verify by converting each result back to decimal. No device or internet needed.

### ⚠ Common Mistakes
- Writing digit 8 or 9 in an octal number, or G in hexadecimal.
- Reading division remainders downward for integers.
- Grouping binary bits from the left instead of from the binary point.

### Try Yourself
Convert (58)₁₀ to binary, octal and hexadecimal.
**Answer:** 58 = 32+16+8+2 → (111010)₂; grouping 111 010 → (72)₈; 0011 1010 → (3A)₁₆. Check: 7×8+2=58; 3×16+10=58. ✔

---

## Lesson 2: Signed Numbers, 2's Complement and Codes (BCD, ASCII, Unicode)

### Objective
To represent negative numbers in 2's complement, subtract by adding, and encode data using BCD, ASCII and Unicode.

### Key Words
| Word | বাংলা অর্থ |
|---|---|
| Complement | পূরক — উল্টানো রূপ |
| Signed number | চিহ্নযুক্ত সংখ্যা — ধনাত্মক/ঋণাত্মক |
| BCD | প্রতিটি দশমিক অঙ্কের ৪-বিট কোড |
| ASCII | ইংরেজি অক্ষরের প্রচলিত কোড |
| Unicode | সব ভাষার অক্ষরের বিশ্বজনীন কোড |

### Explanation

In a fixed width, say 8 bits, the leftmost bit is the **sign bit**: 0 for positive, 1 for negative in 2's complement form.

**2's complement of a number:** write it in binary, invert every bit (1's complement), then add 1.

| Code | Idea | Example |
|---|---|---|
| BCD | Each decimal digit → 4 bits | 259 → 0010 0101 1001 |
| ASCII | 7-bit code (stored in 8 bits) for English letters, digits, symbols | 'A' = 65 = 01000001 |
| Unicode | Unique code point for characters of all languages, including Bangla | 'অ' has its own code point (U+0985) |

Useful ASCII anchors: '0' = 48, 'A' = 65, 'a' = 97. Note that the character '5' (code 53) is not the number 5.

### Bangla Tips
BCD-তে পুরো সংখ্যাকে একসঙ্গে বাইনারি করবে না — **প্রতিটি অঙ্ক আলাদা** করে ৪ বিটে লিখবে। যেমন 259-এর BCD আর 259-এর বাইনারি এক নয়।

### Definition Box
> **2's complement:** The representation of a negative number obtained by inverting all bits of its positive form and adding 1, within a fixed bit width.

### Worked Examples

**Example 1.** Write −13 in 8-bit 2's complement.
+13 = 00001101. Invert: 11110010. Add 1: **11110011**.
Check: 256 − 13 = 243 = 11110011₂. ✔

**Example 2.** Compute 25 − 18 using 8-bit 2's complement addition.
25 = 00011001. −18: 00010010 → invert 11101101 → +1 = 11101110.
Add: 00011001 + 11101110 = 1 00000111. Discard the carry beyond 8 bits → 00000111 = **7**. ✔

**Example 3.** Encode 259 in BCD and write ASCII codes of 'A' and 'a'.
BCD: 2=0010, 5=0101, 9=1001 → **0010 0101 1001**. 'A' = 65 = 01000001; 'a' = 97 = 01100001. Difference is 32, the case bit. ✔

```svg-spec
Title: Two's complement steps for minus thirteen
Canvas: 800x300, white background
Elements: three rows of eight bit boxes: row1 00001101 labelled +13, row2 11110010 labelled invert bits, row3 11110011 labelled add 1 = -13; down arrows between rows; sign bit of last row highlighted red
Style: symbolic diagram only, monospace digits
Alt text: Inverting bits and adding one to form minus thirteen
```

### Safe Practical Task
Write the BCD code of your birth year digit by digit on paper, and check that no 4-bit group exceeds 1001 (9).

### ⚠ Common Mistakes
- Forgetting to add 1 after inverting bits (that gives 1's complement).
- Keeping the extra carry bit in a fixed-width subtraction.
- Confusing BCD of a number with its pure binary form.

### Try Yourself
Write −45 in 8-bit 2's complement.
**Answer:** +45 = 00101101 → invert 11010010 → +1 = **11010011**. Check: 256−45 = 211 = 11010011₂. ✔

---

## Lesson 3: Boolean Algebra and De Morgan's Theorems

### Objective
To use Boolean laws and De Morgan's theorems to simplify logic expressions correctly.

### Key Words
| Word | বাংলা অর্থ |
|---|---|
| Boolean variable | সত্য/মিথ্যা মানের চলক (1/0) |
| Complement (NOT) | বিপরীত মান — A′ |
| Absorption | শোষণ সূত্র |
| De Morgan's theorem | যৌগিক NOT ভাঙার সূত্র |
| Simplify | সরল করা |

### Explanation

Boolean algebra works with only two values, 0 and 1. AND is written as multiplication (A·B or AB), OR as addition (A+B), NOT as a prime (A′).

| Law | AND form | OR form |
|---|---|---|
| Identity | A·1 = A | A+0 = A |
| Null | A·0 = 0 | A+1 = 1 |
| Idempotent | A·A = A | A+A = A |
| Complement | A·A′ = 0 | A+A′ = 1 |
| Absorption | A(A+B) = A | A+AB = A |
| Distributive | A(B+C) = AB+AC | A+BC = (A+B)(A+C) |

**De Morgan's theorems:** (A+B)′ = A′B′ and (AB)′ = A′+B′. In words: break the bar, change the operator.
বাংলা মনে রাখো: "বার ভাঙো, চিহ্ন বদলাও" — যোগ থাকলে গুণ হবে, গুণ থাকলে যোগ হবে, আর প্রতিটি চলকে NOT বসবে।

### Bangla Tips
সাধারণ বীজগণিতের মতো A+A = 2A লিখবে না; Boolean-এ A+A = A। আবার A+BC ভাঙতে গিয়ে AB+AC লিখলেও ভুল — সঠিক রূপ (A+B)(A+C)।

### Definition Box
> **Boolean algebra:** An algebra of two values (0 and 1) with operations AND, OR and NOT, used to describe and simplify logic circuits.

### Worked Examples

**Example 1.** Simplify Y = AB + A′B.
Y = B(A + A′) = B·1 = **B**. ✔ (The output simply follows B.)

**Example 2.** Simplify Y = A + A′B.
Y = (A + A′)(A + B) = 1·(A + B) = **A + B**. ✔

**Example 3.** Apply De Morgan: simplify Y = (A + B)′ + (AB)′.
(A+B)′ = A′B′ and (AB)′ = A′ + B′, so Y = A′B′ + A′ + B′ = A′(B′+1) + B′ = A′ + B′ (since B′+1 = 1, and A′+B′ absorbs). Answer: **Y = A′ + B′**. ✔
Check with A=1, B=1: original (1)′+(1)′ = 0; A′+B′ = 0. With A=0,B=1: original (1)′+(0)′=1; A′+B′=1+0=1. ✔

```svg-spec
Title: De Morgan break the bar change the sign
Canvas: 800x260, white background
Elements: left expression (A+B)' inside rounded box, arrow labelled break bar change + to ., right expression A' B'; second row (AB)' arrow to A' + B'
Style: symbolic text diagram, large clear font
Alt text: De Morgan theorems converting OR to AND and AND to OR under NOT
```

### Safe Practical Task
Take Y = AB + AB′ and simplify on paper, then test all four combinations of A and B in a small table to confirm your answer.

### ⚠ Common Mistakes
- Applying ordinary algebra rules such as A+A = 2A.
- Breaking a NOT bar without changing AND↔OR.
- Cancelling terms as if division existed in Boolean algebra.

### Try Yourself
Simplify Y = A(A + B).
**Answer:** Y = AA + AB = A + AB = A(1+B) = **A** (absorption). ✔

---

## Lesson 4: Logic Gates — Basic, Universal and Special

### Objective
To state the function, symbol idea and truth table of NOT, AND, OR, NAND, NOR, XOR and XNOR gates, and to build other gates from universal gates.

### Key Words
| Word | বাংলা অর্থ |
|---|---|
| Logic gate | যুক্তি গেট — সিদ্ধান্তের ক্ষুদ্র বর্তনী |
| Truth table | সত্যক সারণি — সব ইনপুটে আউটপুট |
| Universal gate | সার্বজনীন গেট — NAND/NOR |
| XOR | ভিন্ন ইনপুটে 1 |
| XNOR | একই ইনপুটে 1 |

### Explanation

| Gate | Expression | Output is 1 when |
|---|---|---|
| NOT | Y = A′ | A = 0 |
| AND | Y = AB | both inputs 1 |
| OR | Y = A+B | at least one input 1 |
| NAND | Y = (AB)′ | NOT (both 1) |
| NOR | Y = (A+B)′ | both inputs 0 |
| XOR | Y = A⊕B = A′B + AB′ | inputs are different |
| XNOR | Y = (A⊕B)′ = AB + A′B′ | inputs are same |

Truth table for two inputs (verified row by row):

| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

NAND and NOR are **universal**: any gate can be built from NAND alone or NOR alone.

### Bangla Tips
XOR মানে "ভিন্ন হলে 1", XNOR মানে "একই হলে 1"। NAND হলো AND-এর উল্টো, NOR হলো OR-এর উল্টো — সত্যক সারণিতে শুধু আউটপুট কলাম উল্টে যায়।

### Definition Box
> **Universal gate:** A gate (NAND or NOR) using only which any other logic gate or circuit can be constructed.

### Worked Examples

**Example 1.** Make a NOT gate from NAND and from NOR.
NAND: join both inputs to A → Y = (A·A)′ = A′. NOR: join both inputs → Y = (A+A)′ = A′. ✔

**Example 2.** Evaluate Y = (A ⊕ B)·C for A=1, B=0, C=1.
A⊕B = 1 (different), then 1·1 = **1**. If C were 0, Y would be 0. ✔

**Example 3.** Build an AND gate using NAND gates only.
First NAND gives (AB)′; feed it to a NAND-as-NOT to invert again: ((AB)′)′ = **AB**. Two NAND gates needed. ✔

```svg-spec
Title: Seven logic gate symbols
Canvas: 900x320, white background
Elements: seven symbolic gate outlines in a row labelled NOT AND OR NAND NOR XOR XNOR; small circle (bubble) on outputs of NOT NAND NOR XNOR; curved input side on OR NOR XOR XNOR; input lines A B and output line Y on each
Style: symbolic line diagram only, black strokes
Alt text: Symbols of basic universal and special logic gates
```

### Safe Practical Task
Draw the truth table of a 3-input AND gate (8 rows) on paper and mark the single row where output is 1.

### ⚠ Common Mistakes
- Confusing XOR with OR (OR gives 1 when both are 1; XOR gives 0).
- Forgetting the bubble (NOT circle) in NAND/NOR symbols.
- Writing NAND expression as A′B′ — that is NOR's equivalent form, not NAND.

### Try Yourself
For A=0, B=0, find NAND, NOR, XOR and XNOR outputs.
**Answer:** NAND=1, NOR=1, XOR=0, XNOR=1 (first row of the table). ✔

---

## Lesson 5: Adder, Encoder and Decoder

### Objective
To add binary numbers with half and full adders and to explain encoder and decoder operation with truth tables.

### Key Words
| Word | বাংলা অর্থ |
|---|---|
| Half adder | দুই বিট যোগের বর্তনী (ক্যারি ইন নেই) |
| Full adder | ক্যারি ইনসহ তিন বিট যোগের বর্তনী |
| Carry | হাতে থাকা অতিরিক্ত বিট |
| Encoder | অনেক ইনপুট → কম বিটের কোড |
| Decoder | কোড → নির্দিষ্ট আউটপুট লাইন |

### Explanation

**Half adder** (inputs A, B): Sum S = A⊕B, Carry C = AB.
**Full adder** (inputs A, B, carry-in Cᵢₙ): S = A⊕B⊕Cᵢₙ, Cₒᵤₜ = AB + Cᵢₙ(A⊕B).

| A | B | Half-adder S | Half-adder C |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

An **encoder** converts one active input line into a binary code (e.g. 4-to-2). A **decoder** does the reverse (e.g. 2-to-4): the code selects exactly one output line.

| Decoder input (A B) | Active output |
|---|---|
| 0 0 | Y₀ |
| 0 1 | Y₁ |
| 1 0 | Y₂ |
| 1 1 | Y₃ |

### Bangla Tips
Encoder মানে "সংকুচিত করা" (4 লাইন → 2 বিট), Decoder মানে "ছড়িয়ে দেওয়া" (2 বিট → 4 লাইনের একটিতে)। যোগের সময় 1+1 = 0, হাতে 1 — এই carry পরের কলামে যাবে।

### Definition Box
> **Full adder:** A combinational circuit that adds three bits (A, B and carry-in) producing a sum bit and a carry-out bit.

### Worked Examples

**Example 1.** Add (1010)₂ + (0111)₂ column by column.
1010 = 10 and 0111 = 7, total 17 = **10001₂**. Column check: rightmost 0+1=1; next 1+1=0 carry 1; next 0+1+carry1=0 carry 1; next 1+0+carry1=0 carry 1; final carry 1 → 10001. ✔

**Example 2.** A full adder has A=1, B=1, Cᵢₙ=1. Find S and Cₒᵤₜ.
S = 1⊕1⊕1 = 1. Cₒᵤₜ = AB + Cᵢₙ(A⊕B) = 1 + 1·0 = **1**. So result is binary 11 = 3, matching 1+1+1. ✔

**Example 3.** A 4-to-2 encoder receives active input I₂ only. What is the output code?
Input number 2 in binary is **10**, so outputs (Y₁Y₀) = 10. A 2-to-4 decoder receiving 10 activates Y₂ only — the reverse operation. ✔

```svg-spec
Title: Half adder block diagram
Canvas: 800x300, white background
Elements: rectangle labelled Half Adder centre; input lines A and B from left; output lines S = A xor B and C = A B to right; small XOR and AND gate symbols inside rectangle
Style: symbolic block diagram, clean lines
Alt text: Half adder producing sum and carry from two input bits
```

### Safe Practical Task
Add your roll number's last two digits as 4-bit binary numbers on paper using column addition, then verify in decimal.

### ⚠ Common Mistakes
- Using a half adder where a carry-in exists (a full adder is required).
- Writing 1+1 = 10 but forgetting to carry the 1 to the next column.
- Swapping encoder and decoder directions.

### Try Yourself
Add (1101)₂ + (0101)₂.
**Answer:** 13 + 5 = 18 = **10010₂**. ✔

---

## Lesson 6: Flip-Flops and Sequential Circuits

### Objective
To describe SR, JK, D and T flip-flops, predict next state Qₙₑₓₜ from inputs, and distinguish sequential from combinational circuits.

### Key Words
| Word | বাংলা অর্থ |
|---|---|
| Flip-flop | এক বিট মনে রাখার বর্তনী |
| Sequential circuit | আগের অবস্থার ওপর নির্ভরশীল বর্তনী |
| Combinational circuit | শুধু বর্তমান ইনপুটের ওপর নির্ভরশীল |
| Toggle | অবস্থা উল্টে যাওয়া |
| Clock | সময়-সংকেত — কখন অবস্থা বদলাবে |

### Explanation

A **combinational** circuit's output depends only on present inputs (gates, adders, encoders, decoders). A **sequential** circuit also depends on stored state — its memory element is the **flip-flop**, which stores 1 bit.

| Flip-flop | Behaviour |
|---|---|
| SR | S=1 sets Q=1; R=1 resets Q=0; S=R=0 holds; S=R=1 invalid (for basic NOR SR latch) |
| JK | Like SR, but J=K=1 toggles Q |
| D | Qₙₑₓₜ = D (data is stored at clock edge) |
| T | T=1 toggles Q; T=0 holds |

JK truth table (Q = present state):

| J | K | Qₙₑₓₜ |
|---|---|---|
| 0 | 0 | Q (hold) |
| 0 | 1 | 0 (reset) |
| 1 | 0 | 1 (set) |
| 1 | 1 | Q′ (toggle) |

### Bangla Tips
Flip-flop = "মনে রাখে"। D flip-flop সবচেয়ে সহজ: ঘড়ির সংকেতে D-তে যা আছে, Q-তে তাই যাবে। JK-তে J=K=1 হলে অবস্থা উল্টে যায় — SR-এর নিষিদ্ধ অবস্থা এখানে কাজের।

### Definition Box
> **Flip-flop:** A sequential circuit element that stores one bit of information and changes state in response to inputs and a clock signal.

### Worked Examples

**Example 1.** A JK flip-flop has Q=0 and J=K=1 at a clock edge. Next state?
Toggle: Qₙₑₓₜ = Q′ = **1**. Another clock with J=K=1 toggles back to 0. ✔

**Example 2.** A D flip-flop receives D sequence 1, 0, 1 at three clock edges. Trace Q.
After edges Q becomes **1, then 0, then 1** — Q copies D each time. ✔

**Example 3.** A T flip-flop starts at Q=1. Inputs at successive clocks: T=0, T=1, T=1. Trace Q.
T=0 hold → 1; T=1 toggle → 0; T=1 toggle → **1**. ✔

```svg-spec
Title: D flip-flop block
Canvas: 800x300, white background
Elements: rectangle labelled D Flip-Flop; input D from left, clock input with triangle marker below left, outputs Q and Q' to right; small memory badge 1 bit inside
Style: symbolic block diagram only
Alt text: D flip-flop storing one bit with clock input
```

### Safe Practical Task
On paper, trace a JK flip-flop for input pairs (J,K) = (1,0), (0,0), (1,1), (0,1) starting from Q=0, writing Q after each clock.

### ⚠ Common Mistakes
- Calling an adder sequential — it has no memory, so it is combinational.
- Using S=R=1 in a basic SR latch and expecting a definite output.
- Forgetting that flip-flop output changes only with the clock (in clocked types), not instantly with D.

### Try Yourself
Starting Q=0, a JK flip-flop gets (J,K)=(1,0) then (0,0). Final Q?
**Answer:** Set → Q=1; hold → Q stays **1**. ✔

---

## Chapter Summary

- Bases: decimal 10, binary 2, octal 8, hexadecimal 16; convert by place value, repeated division/multiplication, or bit grouping (3 for octal, 4 for hex).
- 2's complement represents negatives in fixed width; subtraction becomes addition with carry discarded.
- BCD codes each decimal digit in 4 bits; ASCII codes English characters ('A'=65); Unicode covers all languages including Bangla.
- Boolean laws and De Morgan — (A+B)′=A′B′, (AB)′=A′+B′ — simplify expressions and circuits.
- NAND and NOR are universal; XOR is 1 for different inputs, XNOR for same inputs.
- Half adder: S=A⊕B, C=AB. Full adder also takes carry-in. Encoder compresses lines to code; decoder expands code to one line.
- Flip-flops store 1 bit; JK toggles at J=K=1, D stores data, T toggles at T=1. Memory makes a circuit sequential.

### Revision Checklist
- [ ] Convert one number among all four systems both ways.
- [ ] Write a negative number in 8-bit 2's complement and subtract by adding.
- [ ] Encode a 3-digit number in BCD; recall ASCII of '0', 'A', 'a'.
- [ ] Simplify one expression using absorption and one using De Morgan.
- [ ] Write the 2-input truth table for all seven gates from memory.
- [ ] Add two 4-bit binary numbers; state half vs full adder expressions.
- [ ] Trace JK, D and T flip-flops for three clock steps each.

### Key Terms
Base, positional value, 2's complement, BCD, ASCII, Unicode, Boolean algebra, De Morgan's theorem, truth table, universal gate, XOR, XNOR, half adder, full adder, carry, encoder, decoder, flip-flop, combinational circuit, sequential circuit, toggle, clock.

### Exam Tips
- Always write the base as a subscript, e.g. (1011)₂, so the examiner knows the system.
- Show division remainders or grouping steps — method marks are given even if the final digit slips.
- In truth tables, list inputs in counting order 00, 01, 10, 11 to avoid missing rows.
- For simplification, name the law used beside each step.
- Verify every conversion by converting back; verify every adder result in decimal.

---

## Practice Exercises (10)

1. Convert (92)₁₀ to binary, octal and hexadecimal.
2. Convert (101111)₂ to decimal, octal and hexadecimal.
3. Convert (2F)₁₆ to decimal and binary.
4. Write −29 in 8-bit 2's complement.
5. Encode 407 in BCD.
6. Simplify Y = AB + AB′.
7. Simplify Y = (A′ + B′)′ using De Morgan.
8. Draw the truth table of Y = A⊕B for all input combinations.
9. Add (1110)₂ + (0101)₂ and verify in decimal.
10. A T flip-flop starts at Q=0; T=1 at two successive clocks. Trace Q.

**Answers:** 1. 1011100₂, 134₈, 5C₁₆ (64+16+8+4=92; 1×64+3×8+4=92; 5×16+12=92). 2. 47, 57₈, 2F₁₆ (32+8+4+2+1=47). 3. 47, 101111₂. 4. 00011101 → 11100010 → 11100011 (256−29=227). 5. 0100 0000 0111. 6. A(B+B′)=A. 7. A″B″ = AB. 8. 00→0, 01→1, 10→1, 11→0. 9. 10011₂ (14+5=19). 10. Q: 0→1→0.

---

## MCQ (15) — with answers and explanations

**1.** The base of the hexadecimal system is —
a) 8  b) 16  c) 10  d) 2
**Answer: b.** Hexadecimal uses 16 symbols (0–9, A–F).

**2.** (1010)₂ in decimal is —
a) 10  b) 12  c) 8  d) 1010
**Answer: a.** 8+0+2+0 = 10.

**3.** Binary bits are grouped in — to convert to octal.
a) 2  b) 4  c) 3  d) 8
**Answer: c.** Because 2³ = 8.

**4.** ASCII code of 'A' is —
a) 48  b) 97  c) 32  d) 65
**Answer: d.** '0'=48, 'a'=97, 'A'=65.

**5.** BCD code of decimal digit 9 is —
a) 1001  b) 1010  c) 0111  d) 1111
**Answer: a.** 8+1 = 9 in 4 bits; 1010 is invalid BCD.

**6.** 8-bit 2's complement of −1 is —
a) 10000001  b) 11111111  c) 00000001  d) 11111110
**Answer: b.** Invert 00000001 → 11111110, add 1 → 11111111 (256−1=255).

**7.** By De Morgan, (AB)′ equals —
a) A′B′  b) AB  c) A′+B′  d) A+B
**Answer: c.** Break the bar, change AND to OR.

**8.** Which gate is universal?
a) AND  b) OR  c) XOR  d) NAND
**Answer: d.** NAND (and NOR) can build every gate.

**9.** XOR output is 1 when inputs are —
a) different  b) both 1  c) both 0  d) same
**Answer: a.** XOR: 01 and 10 give 1.

**10.** Half-adder carry expression is —
a) A+B  b) AB  c) A⊕B  d) (AB)′
**Answer: b.** Carry is 1 only when both inputs are 1; sum is A⊕B.

**11.** A 2-to-4 decoder has — output lines.
a) 2  b) 3  c) 4  d) 8
**Answer: c.** 2 input bits select one of 2² = 4 lines.

**12.** In a JK flip-flop, J=K=1 causes —
a) hold  b) set  c) reset  d) toggle
**Answer: d.** Output becomes Q′.

**13.** (3C)₁₆ in decimal is —
a) 60  b) 44  c) 312  d) 36
**Answer: a.** 3×16 + 12 = 60.

**14.** Which circuit has memory?
a) Adder  b) Flip-flop  c) Encoder  d) Decoder
**Answer: b.** Flip-flop stores 1 bit; the others are combinational.

**15.** Unicode is needed mainly because —
a) it is faster  b) ASCII uses too many bits  c) it covers characters of all languages  d) it replaces binary
**Answer: c.** ASCII covers mainly English; Unicode includes Bangla and others.

*Answer key distribution: a=4 (2,5,9,13), b=4 (1,6,10,14), c=4 (3,7,11,15), d=3 (4,8,12).*

---

## Short Questions (8)

1. **Why does a computer use binary?** Two states (ON/OFF) are easy and reliable to build with electronic switches, and Boolean logic maps directly onto them.
2. **Distinguish BCD from pure binary.** BCD codes each decimal digit separately in 4 bits (259 → 0010 0101 1001); pure binary codes the whole value (259 → 100000011).
3. **State De Morgan's two theorems.** (A+B)′ = A′B′ and (AB)′ = A′+B′.
4. **Why are NAND and NOR called universal?** Any other gate (NOT, AND, OR, etc.) can be built using only NAND gates, or only NOR gates.
5. **Half adder vs full adder.** Half adder adds 2 bits with no carry-in; full adder adds 2 bits plus carry-in, so full adders can be chained for multi-bit addition.
6. **Encoder vs decoder.** Encoder turns one active input line into a binary code; decoder turns a binary code into one active output line.
7. **What is a sequential circuit?** A circuit whose output depends on present inputs and stored past state, using flip-flops as memory.
8. **ASCII vs Unicode.** ASCII is a 7-bit code mainly for English; Unicode assigns code points to characters of all languages, including Bangla.

---

## Creative Questions (3) — with full answers

### Creative 1
Rahim's roll number is 45. His teacher asks him to write it in binary, octal and hexadecimal, and then to add binary 1010 and 0111 for a class demo.
a) What is the base of the octal system? (1)
b) Explain why binary bits are grouped in fours for hexadecimal conversion. (2)
c) Convert 45 to binary, octal and hexadecimal with steps. (3)
d) Perform the binary addition and verify the result in decimal. (4)

**Answer:**
a) Base 8.
b) Because 2⁴ = 16: each group of 4 bits has exactly 16 possible patterns, matching the 16 hexadecimal symbols, so each group maps to one hex digit.
c) 45 ÷ 2 remainders upward: 101101₂. Group in threes: 101 101 → 55₈. Group in fours: 0010 1101 → 2D₁₆. Check: 32+8+4+1=45; 5×8+5=45; 2×16+13=45.
d) 1010₂ + 0111₂: column addition gives 10001₂. Decimal check: 1010₂=10, 0111₂=7, sum 17, and 10001₂ = 16+1 = 17. ✔

### Creative 2
A small calculator stores numbers in 8 bits. It must compute 25 − 18 and display the digit sequence 259 on a BCD display driver.
a) What does BCD stand for? (1)
b) Why is 2's complement used for subtraction? (2)
c) Compute 25 − 18 using 2's complement addition. (3)
d) Encode 259 in BCD and explain why it differs from the binary of 259. (4)

**Answer:**
a) Binary Coded Decimal.
b) It lets the same adder circuit do subtraction by adding the complement, with no separate subtractor; the sign is carried by the leftmost bit.
c) 25 = 00011001; −18: 00010010 → invert 11101101 → +1 = 11101110. Sum = 1 00000111; discard carry → 00000111 = 7.
d) BCD: 2=0010, 5=0101, 9=1001 → 0010 0101 1001. Pure binary of 259 is 100000011 (9 bits) because it codes the whole value, while BCD codes each decimal digit separately so each digit can drive one display directly.

### Creative 3
A school lab has only NAND gates. Students must build a NOT gate and an AND gate, then use a JK flip-flop as a one-bit memory that toggles on each clock.
a) Which gates are universal? (1)
b) Explain the toggle condition of a JK flip-flop. (2)
c) Show how to build NOT and AND from NAND gates, with expressions. (3)
d) Starting from Q=0 with J=K=1, trace Q for three clock pulses and explain why this circuit is sequential, unlike the NAND gates. (4)

**Answer:**
a) NAND and NOR.
b) When J=K=1, each clock edge makes Qₙₑₓₜ = Q′, so the stored bit flips every pulse.
c) NOT: join NAND inputs to A → (A·A)′ = A′. AND: NAND gives (AB)′; invert it with a NAND-as-NOT → ((AB)′)′ = AB. Total two NAND gates for AND.
d) Q: 0 → 1 → 0 → 1 after the three pulses. It is sequential because its output depends on the stored previous state as well as inputs; NAND gate output depends only on present inputs, so it is combinational.

---

*End of Chapter 3. Prepared originally for Megamind ecosystem; not uploaded to any site by the writer.*
