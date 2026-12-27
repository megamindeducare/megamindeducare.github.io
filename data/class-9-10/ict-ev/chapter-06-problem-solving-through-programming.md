# Class 9-10 — Information and Communication Technology (English Version)
## Chapter 6: Problem Solving through Programming

### Editorial Note
আসসালামু আলাইকুম। এই অধ্যায়টি Megamind-এর জন্য সম্পাদকীয়ভাবে তৈরি original পাঠ, মূল বইয়ের হুবহু কপি নয়। সূত্র: PBS guide 2026 + bcsjobguide + rehmanahmad-এ 6 chapters-এর নাম/ক্রম মিলেছে, ছাপা পৃষ্ঠা সরাসরি যাচাই হয়নি — unverified। এটি BV-এর অনুবাদ-কপি নয়; সব উদাহরণ ও সংখ্যা BV থেকে আলাদা নিজের বানানো, কাল্পনিক practice হিসেবে চিহ্নিত, এবং ছোট program-গুলোর output চালিয়ে যাচাই করা হয়েছে। Status: qc, verified নয়।

### Chapter Introduction (English)
Programming is a disciplined way to solve problems: understand the problem, plan steps (algorithm), draw the flow (flowchart), write instructions in a language such as Python, run, test and correct errors. In this chapter we learn variables, input/output, conditions, loops, lists and simple functions, and finish with a revision of the whole book and SSC preparation.

### Learning Outcomes
1. Break a problem into input, process and output and write an algorithm.
2. Draw and read flowcharts using standard symbols.
3. Write pseudocode and translate it into a small Python program.
4. Use variables, data types, operators and input/output correctly.
5. Apply if/elif/else conditions to make decisions.
6. Use for and while loops for repetition and trace their output.
7. Store and process several values using a list and simple functions.
8. Test, debug and revise programs, and plan SSC revision for all six chapters.

### Lesson 1: Problem Solving, Algorithms and Flowcharts
- **Objective:** Analyse a problem and express its solution as an algorithm and flowchart.
- **Key Words:** Algorithm — step-by-step solution — অ্যালগরিদম/ধাপে ধাপে সমাধান; Flowchart — diagram of steps — ফ্লোচার্ট; Input — data given to program — ইনপুট; Process — calculation/action — প্রক্রিয়া; Output — result shown — আউটপুট।
- **Detailed Explanation:** First understand: What is given (input)? What must be found (output)? What rules connect them (process)? An algorithm lists clear, finite, ordered steps. A flowchart draws them: oval = start/end, parallelogram = input/output, rectangle = process, diamond = decision, arrows = flow. A good algorithm works for all valid inputs, not only one example, and always ends.

| Symbol | Shape | Meaning |
|---|---|---|
| Terminator | Oval | Start / End |
| Input/Output | Parallelogram | Read / Print |
| Process | Rectangle | Calculate / assign |
| Decision | Diamond | Yes/No question |
| Flow line | Arrow | Order of steps |

- **বাংলা সহায়তা:** আগে ইনপুট, প্রক্রিয়া, আউটপুট বুঝো। অ্যালগরিদম ধাপের তালিকা, ফ্লোচার্ট তার ছবি — ডায়মন্ড মানে সিদ্ধান্ত।
- > **Definition/Formula Box:** Problem solving = Understand → Plan (algorithm/flowchart) → Code → Test → Correct.
- **Worked Examples:** *(কাল্পনিক practice, সংখ্যা নিজের বানানো)*
  1. Algorithm: average of 14 and 22. Steps: read a,b; sum=a+b; avg=sum/2; print avg. **Output:** (14+22)/2 = 18.0.
  2. Flowchart decision: "Is n > 0?" Yes → print "Positive"; No → print "Not positive". For n = −3: **Output:** Not positive.
  3. Pseudocode: `total ← 0; for i in 1..4: total ← total + i; print total`. **Output:** 1+2+3+4 = 10.
- **svg-spec:** Flowchart: oval Start → parallelogram Input n → diamond n>0? → two rectangles → oval End; symbolic only, no faces.
- **Safe Practical Task:** Write an algorithm for making tea / arranging books (practice) in 6 finite steps; swap with a classmate and check clarity.
- **⚠ Common Mistakes:** Vague steps like "calculate somehow"; flowchart arrows with no direction; algorithm that never ends.
- **Try Yourself:** In a flowchart, which shape is a decision? **Answer:** Diamond.

### Lesson 2: Programming Languages, Variables and Data Types
- **Objective:** Explain translators and use variables, types and operators in Python.
- **Key Words:** Program — set of instructions for computer — প্রোগ্রাম; Variable — named storage for a value — ভ্যারিয়েবল/চলক; Data type — kind of value — ডেটা টাইপ; Compiler/Interpreter — translator to machine code — অনুবাদক প্রোগ্রাম; Operator — symbol for an operation — অপারেটর।
- **Detailed Explanation:** Computers execute machine code (binary). Programming languages such as Python, C and Java let humans write readable instructions; a compiler translates the whole program before running, an interpreter translates and runs line by line (Python mainly works this way). A variable stores a value under a name: `age = 15`. Common types: int (whole number), float (decimal), str (text in quotes), bool (True/False). Operators: `+ - * /` arithmetic, `//` whole-number division, `%` remainder, `**` power, comparison `== != > < >= <=`.

| Expression | Meaning | Result |
|---|---|---|
| 7 + 4 | addition | 11 |
| 7 // 4 | quotient | 1 |
| 7 % 4 | remainder | 3 |
| 2 ** 3 | power | 8 |
| 7 == 7 | equal? | True |

- **বাংলা সহায়তা:** ভ্যারিয়েবল নামওয়ালা বাক্স; int পূর্ণসংখ্যা, float দশমিক, str লেখা। `%` ভাগশেষ, `//` পূর্ণ ভাগফল, `==` সমান কিনা যাচাই।
- > **Definition/Formula Box:** Assignment `x = value` stores value in x; `==` compares, `=` assigns — never confuse them.
- **Worked Examples:** *(কাল্পনিক practice, output যাচাই করা)*
  1. ```python
     a = 7; b = 4
     print(a + b, a - b, a * b, a // b, a % b)
     ```
     **Output:** `11 3 28 1 3`
  2. ```python
     name = "Nusrat"; score = 86.5
     print(name, type(score))
     ```
     **Output:** `Nusrat <class 'float'>` (practice name)
  3. ```python
     x = 13
     print(x % 2)
     ```
     **Output:** `1` — so 13 is odd.
- **svg-spec:** Three labelled boxes (int 15, float 86.5, str "text") with arrows into a computer rectangle; symbolic, no faces.
- **Safe Practical Task:** In a school computer/approved practice editor, create three variables and print them; use practice values only, no personal data.
- **⚠ Common Mistakes:** Using `=` to compare; forgetting quotes around text; variable names with spaces.
- **Try Yourself:** Value of `10 % 3`? **Answer:** 1.

### Lesson 3: Input, Output and Simple Calculations
- **Objective:** Read input, convert types, calculate and print formatted results.
- **Key Words:** Input function — reads user data — ইনপুট ফাংশন; Convert — change data type — রূপান্তর; String — text data — স্ট্রিং; Concatenate — join strings — জোড়া দেওয়া; Debug — find and fix errors — ত্রুটি ঠিক করা।
- **Detailed Explanation:** `input()` always returns a string, so convert with `int()` or `float()` before arithmetic. `print()` shows output; commas separate items with spaces. Plan calculations with brackets to control order: multiplication/division before addition/subtraction. Test with simple known values first, then edge cases such as zero. Never enter passwords or private information into practice programs or unknown websites.

| Code | Input (practice) | Output |
|---|---|---|
| `n = int(input()); print(n * 3)` | 17 | 51 |
| `print(17 + 25)` | — | 42 |
| `print("Sum:", 17 + 25)` | — | Sum: 42 |

- **বাংলা সহায়তা:** `input()` লেখা (string) দেয়; হিসাবের আগে `int()`/`float()` দিয়ে বদলাও। সহজ মান দিয়ে আগে পরীক্ষা করো।
- > **Definition/Formula Box:** Area of rectangle = length × width; Average = sum ÷ count; °F = °C × 9/5 + 32.
- **Worked Examples:** *(কাল্পনিক practice, output যাচাই করা)*
  1. ```python
     length = 9; width = 6
     print(length * width)
     ```
     **Output:** `54`
  2. ```python
     temp_c = 30
     print(temp_c * 9 / 5 + 32)
     ```
     **Output:** `86.0`
  3. Pseudocode → code: read two practice numbers 17 and 25, print sum. `a=17; b=25; print(a+b)` **Output:** `42`
- **svg-spec:** Keyboard arrow into process box "int(input())" then arrow to screen "Output"; symbolic diagram, no faces.
- **Safe Practical Task:** Write a program to find the average of three practice marks; test with marks whose average you know.
- **⚠ Common Mistakes:** Adding strings `"17" + "25"` gives `"1725"`, not 42; dividing by zero.
- **Try Yourself:** `int("45") + 5` = ? **Answer:** 50.

### Lesson 4: Decisions — if, elif and else
- **Objective:** Use conditions to choose different paths, including nested/multiple choices.
- **Key Words:** Condition — true/false test — শর্ত; Branch — alternative path — শাখা; elif — else-if, another test — আরেকটি শর্ত; Indentation — spacing showing block — ইনডেন্টেশন/ফাঁক; Comparison — checking relation — তুলনা।
- **Detailed Explanation:** `if` runs its block only when the condition is True. `elif` tests further conditions in order; `else` catches all remaining cases. Indentation (usually 4 spaces) shows which lines belong to a block — Python depends on it. Order conditions carefully: test the highest grade boundary first. Combined conditions use `and`, `or`, `not`. Every learner, boy or girl, should get equal chance to practise and present solutions; help classmates kindly, never mock mistakes.

| Marks (practice rule) | Condition order | Grade |
|---|---|---|
| 80 or more | marks >= 80 | A |
| 60–79 | elif marks >= 60 | B |
| Below 60 | else | C |

- **বাংলা সহায়তা:** শর্ত সত্য হলে if-এর অংশ চলবে; elif পরের শর্ত, else বাকি সব। ইনডেন্টেশন ঠিক রাখো, শর্তের ক্রম ভাবো।
- > **Definition/Formula Box:** `if condition: ... elif condition2: ... else: ...` — first True branch runs, rest are skipped.
- **Worked Examples:** *(কাল্পনিক practice, output যাচাই করা)*
  1. ```python
     marks = 73
     if marks >= 80: print("A")
     elif marks >= 60: print("B")
     else: print("C")
     ```
     **Output:** `B`
  2. ```python
     n = -8
     print("Positive" if n > 0 else "Not positive")
     ```
     **Output:** `Not positive`
  3. Flowchart/pseudocode: if age ≥ 18 print "Adult" else "Minor"; age = 16 (practice). **Output:** Minor.
- **svg-spec:** Diamond decision with Yes/No arrows to two process boxes merging to End; symbolic, no faces.
- **Safe Practical Task:** Write a program that prints "Even"/"Odd" for a practice number; test 10 and 13.
- **⚠ Common Mistakes:** Writing `if marks = 80`; forgetting the colon `:`; wrong indentation; testing `>= 60` before `>= 80` so A is never reached.
- **Try Yourself:** marks = 85 with the table above gives? **Answer:** A.

### Lesson 5: Loops — Repetition with for and while
- **Objective:** Repeat actions with for/while loops and trace variable changes.
- **Key Words:** Loop — repeated execution — লুপ/পুনরাবৃত্তি; Iteration — one repetition — একবার ঘোরা; Counter — variable counting repeats — গণক; Accumulator — variable building a total — যোগফল জমানো চলক; Infinite loop — never-ending loop — অসীম লুপ।
- **Detailed Explanation:** A `for` loop repeats over a sequence/range: `range(1,6)` gives 1,2,3,4,5 (end excluded). A `while` loop repeats while its condition stays True, so the loop variable must change inside or it runs forever. Tracing — writing variable values each iteration in a table — is the safest way to predict output and find errors.

| Iteration i | s before | s = s + i | s after |
|---|---|---|---|
| 1 | 0 | 0+1 | 1 |
| 2 | 1 | 1+2 | 3 |
| 3 | 3 | 3+3 | 6 |
| 4 | 6 | 6+4 | 10 |
| 5 | 10 | 10+5 | 15 |

- **বাংলা সহায়তা:** for নির্দিষ্ট সংখ্যকবার, while শর্ত সত্য থাকা পর্যন্ত ঘোরে। range-এর শেষ সংখ্যা বাদ। টেবিলে মান লিখে output মেলাও।
- > **Definition/Formula Box:** Sum 1..n = n(n+1)/2. Check: n=5 → 5×6/2 = 15.
- **Worked Examples:** *(কাল্পনিক practice, output যাচাই করা)*
  1. ```python
     s = 0
     for i in range(1, 6): s += i
     print(s)
     ```
     **Output:** `15`
  2. ```python
     n = 6; f = 1
     for i in range(1, n + 1): f *= i
     print(f)
     ```
     **Output:** `720` (6! = 720)
  3. ```python
     i = 3
     while i > 0:
         print(i); i -= 1
     ```
     **Output:** `3`, `2`, `1` on separate lines.
- **svg-spec:** Circular arrow loop around a process box with counter i increasing; symbolic diagram, no faces.
- **Safe Practical Task:** Print the multiplication table of a practice number (e.g. 7) from 1 to 10 using a loop; verify two lines by hand.
- **⚠ Common Mistakes:** `range(1,5)` expecting 5 included; forgetting to update the while variable; accumulator started inside the loop.
- **Try Yourself:** `for i in range(3): print(i)` outputs? **Answer:** 0, 1, 2 on separate lines.

### Lesson 6: Lists, Functions, Debugging — Whole-Book Revision and SSC Preparation
- **Objective:** Process collections with lists/functions, debug systematically, and revise all six chapters for SSC.
- **Key Words:** List — ordered collection of values — লিস্ট/তালিকা; Index — position number starting at 0 — ইনডেক্স; Function — reusable named block — ফাংশন; Return — send a value back — মান ফেরত দেওয়া; Revision — planned re-study — পুনরাবৃত্তি/রিভিশন।
- **Detailed Explanation:** A list stores many values: `nums = [4, 9, 2, 11]`; `nums[0]` is 4. Built-in `len()`, `sum()`, `max()`, `min()` process lists. A function packages reusable steps with parameters and `return`. Debugging: read the error message, check line number, print intermediate values, test small inputs, fix one thing at a time. Write programs that help people and respect everyone; never write code to harass, cheat in exams, break into accounts, or spread harmful content.

| Chapter (whole book) | Core revision focus | Self-test |
|---|---|---|
| 1. Information and Communication Technology and Our Bangladesh | ICT uses, e-services, opportunities and responsibilities | Explain 3 benefits + 2 cautions |
| 2. Computer Maintenance and Cyber Security | Care, troubleshooting, passwords, safe use | List safe-password rules |
| 3. Internet and Introduction to Web | Internet/web basics, browsing, searching, safety | Define web vs internet |
| 4. My Writings and Accounts | Word processing and spreadsheet/accounts skills | Format a page; total a table |
| 5. Multimedia and Graphics | Elements, raster/vector, formats, copyright | Choose format for 5 needs |
| 6. Problem Solving through Programming | Algorithm, flowchart, Python decisions/loops/lists | Trace and write small programs |

**SSC preparation plan:** (1) Revise one chapter at a time with the table above, writing key terms from memory. (2) Practise MCQs and short questions under time; mark weak topics and re-study them. (3) For creative questions: read the stem, underline data, answer a/b/c/d in order with examples/calculations. (4) For programming, trace loops/conditions in tables and test edge cases. (5) Keep sleep, prayer/quiet reflection according to your own faith, family time and health in balance; respect all religions and classmates, and never bully or copy unfairly. Exact SSC marks/question patterns must be checked from the current board syllabus — unverified here, do not rely on memory alone.

- **বাংলা সহায়তা:** লিস্টে অনেক মান, ইনডেক্স 0 থেকে শুরু। ফাংশন পুনঃব্যবহারযোগ্য ধাপ। SSC-র জন্য ছয় অধ্যায়ের ছক ধরে রিভিশন, সময় ধরে অনুশীলন, দুর্বল জায়গা আবার পড়ো।
- > **Definition/Formula Box:** `def name(parameter): ... return value` — call it as `name(argument)`.
- **Worked Examples:** *(কাল্পনিক practice, output যাচাই করা)*
  1. ```python
     nums = [4, 9, 2, 11]
     print(max(nums), sum(nums))
     ```
     **Output:** `11 26`
  2. ```python
     def square(x): return x * x
     print([square(i) for i in range(1, 5)])
     ```
     **Output:** `[1, 4, 9, 16]`
  3. Algorithm → program: count even numbers in [3, 8, 5, 12] (practice). Pseudocode: count=0; for each n: if n%2==0 count+=1; print count. **Output:** `2`
- **svg-spec:** Six chapter boxes in a row feeding into a revision checklist circle; symbolic diagram, no human faces.
- **Safe Practical Task:** Make a one-page revision chart for all six chapters and a 7-day practice timetable; tick off completed self-tests honestly.
- **⚠ Common Mistakes:** Indexing a list from 1; forgetting `return`; revising only favourite chapters; memorising code without tracing it.
- **Try Yourself:** `nums = [5, 8, 3]; print(nums[1])` outputs? **Answer:** 8.

### Chapter Summary + Revision + Key Terms + Exam Tips
**Summary:** Solve problems by understanding input/process/output, planning with algorithms/flowcharts/pseudocode, then coding with variables, types, operators, input/output, conditions, loops, lists and functions. Trace and test every program, including edge cases, and debug one error at a time.
**Revision:** Redraw flowchart symbols; trace one if/elif and one loop in tables; write programs for average, even/odd, sum 1..n, largest in a list; revise all six chapters using Lesson 6 table.
**Key Terms:** algorithm অ্যালগরিদম, flowchart ফ্লোচার্ট, variable ভ্যারিয়েবল, condition শর্ত, loop লুপ, list লিস্ট, function ফাংশন, debug ত্রুটি ঠিক করা।
**Exam Tips:** Show algorithm/flowchart steps neatly; in code questions keep indentation and colons; trace outputs in a table before writing the final answer; state input/output clearly; check `=` vs `==` and range end exclusion.

### Practice Exercises (অনুশীলনী)
*(কাল্পনিক practice — নিজের বানানো সংখ্যা, output যাচাই করা)*
1. Write an algorithm to find the larger of two numbers. **Answer:** Read a,b; if a>b print a else print b (handle equality if asked).
2. `print(9 // 2, 9 % 2)` output? **Answer:** `4 1`
3. Average of 20, 26, 32? **Answer:** 78/3 = 26.0.
4. Program: print "Pass" if marks ≥ 33 else "Fail"; marks = 29. **Output:** Fail.
5. Sum 1..10 using formula/loop. **Answer:** 55.
6. `for i in range(2, 9, 2): print(i)` output? **Answer:** 2, 4, 6, 8 on separate lines.
7. Largest of [15, 7, 21, 9]? **Answer:** 21.
8. Define a function to double a number and call it with 14. **Answer:** `def double(x): return 2*x; print(double(14))` → 28.
9. Why must `input()` be converted before addition? **Answer:** It returns a string; `int()`/`float()` makes it numeric.
10. Name two debugging steps. **Answer:** Read error/line number; print intermediate values and test small inputs (any two valid).

### MCQ
1. An algorithm is: a) A computer brand b) Step-by-step solution steps c) A type of monitor d) Only a flowchart **Answer: b** — An algorithm lists ordered solution steps.
2. Flowchart decision shape is: a) Diamond b) Oval c) Rectangle d) Circle **Answer: a** — Diamond asks a yes/no question.
3. Which is a valid variable assignment? a) `5 = x` b) `x y = 5` c) `x = 5` d) `x == = 5` **Answer: c** — Name on the left, value on the right.
4. `10 % 4` equals: a) 2.5 b) 0 c) 4 d) 2 **Answer: d** — Remainder of 10÷4 is 2.
5. `input()` returns which type? a) String b) Integer c) Float d) Boolean **Answer: a** — Convert with int()/float() for arithmetic.
6. Which operator compares equality? a) `=` b) `==` c) `:=` d) `=>` **Answer: b** — `==` compares; `=` assigns.
7. marks = 73 with A≥80, B≥60, else C gives: a) A b) C c) B d) Error **Answer: c** — 73 reaches the elif B branch.
8. `range(1, 6)` produces: a) 1 to 6 b) 0 to 5 c) 1 to 5 in steps of 6 d) 1,2,3,4,5 **Answer: d** — End value 6 is excluded.
9. Sum of 1..5 is: a) 15 b) 10 c) 20 d) 25 **Answer: a** — 1+2+3+4+5 = 15.
10. A while loop must usually: a) Never change its variable b) Change the condition variable inside c) Use no condition d) Run exactly once **Answer: b** — Otherwise it may loop forever.
11. `nums = [4, 9, 2]; nums[0]` is: a) 9 b) 2 c) 4 d) Error **Answer: c** — Indexing starts at 0.
12. A function sends a value back using: a) print only b) input c) loop d) return **Answer: d** — `return` passes the result to the caller.
13. Debugging means: a) Finding and fixing errors b) Deleting the program c) Copying code d) Increasing font size **Answer: a** — Debug = locate and correct faults.
14. Pseudocode is: a) Machine code b) Plain-language outline of steps c) A virus d) Only comments **Answer: b** — It plans logic before real code.
15. Best first test for a new program is: a) Huge random data b) No test c) Simple known values d) Someone's password **Answer: c** — Known values reveal errors safely.
*Distribution: a=4, b=4, c=4, d=3.*

### Short Questions
1. Define algorithm. **Answer:** A finite, ordered, clear set of steps that solves a problem.
2. Input, process, output — meaning. **Answer:** Data given, actions/calculations performed, result produced.
3. Compiler vs interpreter. **Answer:** Compiler translates whole program first; interpreter translates/runs line by line.
4. Why is indentation important in Python? **Answer:** It defines which lines belong to if/loop/function blocks.
5. `=` vs `==`. **Answer:** `=` assigns a value; `==` compares equality.
6. What does `range(3)` give? **Answer:** 0, 1, 2.
7. What is a list index? **Answer:** Position of an item, starting from 0.
8. State two SSC revision habits. **Answer:** Timed practice with error review; chapter-wise self-tests from memory (any two valid).

### Creative Questions
**Creative 1:** *(কাল্পনিক practice)* A class club records practice scores [12, 18, 9, 21] and wants the total and the highest score.
a) What is a list? **Answer:** An ordered collection of values stored under one name.
b) Write pseudocode for the total. **Answer:** total←0; for each score: total←total+score; print total.
c) Write Python code and output for total and maximum. **Answer:** `scores=[12,18,9,21]; print(sum(scores), max(scores))` → Output: `60 21` (verified).
d) How would you test this program reliably? **Answer:** Try simple lists with known sum/max, a single-item list, and check indexing/empty-list handling; trace values and fix one error at a time.

**Creative 2:** *(কাল্পনিক practice)* A program should print grade A for marks ≥ 80, B for ≥ 60, otherwise C. A student writes the `>= 60` test first, so 90 prints B.
a) What is a condition? **Answer:** A true/false test that controls which branch runs.
b) Why did 90 print B? **Answer:** 90 satisfies `>= 60` first, so that branch runs and later branches are skipped.
c) Write the corrected code for marks = 90 and its output. **Answer:** `marks=90; if marks>=80: print("A") elif marks>=60: print("B") else: print("C")` → Output: `A` (verified logic).
d) Draw/describe the flowchart and one edge-case test. **Answer:** Start → input marks → diamond marks≥80? Yes→print A; No→diamond marks≥60? Yes→print B; No→print C → End. Test boundary values 80, 60 and 59.

**Creative 3:** *(কাল্পনিক practice)* Nadia and Rahim (practice names) revise ICT for SSC. Nadia only memorises code; Rahim traces loops in tables and revises all six chapters with self-tests.
a) What is tracing? **Answer:** Recording variable values step by step to predict/check program output.
b) Trace `s=0; for i in range(1,5): s+=i` and give output. **Answer:** s becomes 1, 3, 6, 10 → Output: `10`.
c) Compare the two revision methods. **Answer:** Memorising alone fails when numbers change; tracing plus chapter-wise self-tests builds transferable understanding and reveals weak topics.
d) Make a balanced SSC revision plan using the whole book. **Answer:** Rotate Chapters 1–6 with key-term recall, timed MCQ/short/creative practice, programming traces, error log and re-study of weak areas; confirm current board pattern from official syllabus (unverified here); keep rest, family time and respectful, honest study habits, treating all classmates equally and never bullying or cheating.
