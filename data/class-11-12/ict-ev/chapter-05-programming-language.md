# Class Eleven–Twelve — Information and Communication Technology (English Version)
## Chapter Five: Programming Language

> **Editorial Note (সম্পাদকীয় নোট):** আসসালামু আলাইকুম। This is original lesson content written in Megamind Educare's own words for HSC learners. The chapter title is a factual curriculum item; every explanation, C program, example and question here is newly created, and no text has been translated or copied from the Bangla Version book or any guide. বাংলা সহায়তা: প্রতিটি lesson-এ key term-এর বাংলা অর্থ ও Bangla Tips দেওয়া আছে, যাতে English পড়তে গিয়ে অর্থ আটকে না যায়। The six lesson titles and their order are an editorial arrangement by Megamind Educare to cover the chapter's themes in a logical learning sequence; they are not a verified copy of the internal lesson headings of the printed NCTB book. Reported page range (145–189) has not been verified against a printed copy, so the status of this file is **qc**, not verified, and it is not published.

### Chapter Introduction (অধ্যায় পরিচিতি)

A computer is powerful, but it understands only one thing directly: patterns of 0 and 1, called **machine language**. Human beings, on the other hand, think in words, formulas and logical steps. A **programming language** is the bridge between these two worlds — a set of rules and symbols with which we write instructions that a computer can eventually execute.

In this chapter we first travel through the **generations** of programming languages, from raw binary code to modern languages close to English, and meet the **translators** — assembler, compiler and interpreter — that convert our writing into machine code. Then we learn to plan a solution before coding, using an **algorithm** (step-by-step method) and a **flowchart** (the same plan drawn with symbols). After that we enter the C language properly: the structure of a C program, data types, variables, constants and operators; input and output with `scanf()` and `printf()`; decision-making with conditions and repetition with loops; and finally **arrays**, which store many values under one name, and **functions**, which divide a big program into small reusable parts. Every program in this chapter has been traced by hand, line by line, so that you can follow exactly what the computer will print.

### Learning Outcomes (শিখনফল)

After finishing this chapter, the learner will be able to—

1. describe the generations of programming languages with examples and explain the work of assembler, compiler and interpreter;
2. write a correct algorithm for a simple problem and draw its flowchart using standard symbols;
3. state the structure of a C program and use keywords, identifiers, variables and constants correctly;
4. choose suitable data types and apply arithmetic, relational, logical, assignment and increment/decrement operators;
5. take input and show output in C using `scanf()` and `printf()` with correct format specifiers;
6. solve problems using `if`, `if–else`, `else if` ladder, `switch` and the `for`, `while` and `do–while` loops;
7. declare, initialise and process one-dimensional arrays, including searching for the largest value and finding a sum or average;
8. define and call user-defined functions with and without arguments and return values, and explain recursion in simple terms.

**Key terms of the chapter (অধ্যায়ের মূল শব্দ):** programming language = প্রোগ্রামিং ভাষা; machine language = যন্ত্রের ভাষা; compiler = কম্পাইলার (পুরো প্রোগ্রাম একবারে অনুবাদকারী); interpreter = ইন্টারপ্রেটার (লাইন ধরে অনুবাদকারী); algorithm = অ্যালগরিদম (ধাপে ধাপে সমাধান পদ্ধতি); flowchart = ফ্লোচার্ট (প্রবাহচিত্র); variable = চলক; data type = ডেটা টাইপ (তথ্যের ধরন); operator = অপারেটর (ক্রিয়াচিহ্ন); loop = লুপ (পুনরাবৃত্তি); array = অ্যারে (একই নামে অনেক মানের সারি); function = ফাংশন (নাম দেওয়া ছোট কাজের অংশ)।

---

## Lesson 1: Generations of Programming Languages and Translators

**Objective (উদ্দেশ্য):** To explain how programming languages developed generation by generation, and to distinguish assembler, compiler and interpreter.

**Key words:** machine language = যন্ত্রের ভাষা (শুধু 0 ও 1); assembly language = অ্যাসেম্বলি ভাষা (সংক্ষিপ্ত সাংকেতিক নির্দেশ); high-level language = উচ্চস্তরের ভাষা (মানুষের ভাষার কাছাকাছি); translator = অনুবাদক প্রোগ্রাম; source code = সোর্স কোড (আমাদের লেখা প্রোগ্রাম); object code = অবজেক্ট কোড (যন্ত্রে চালানোর উপযোগী রূপ)।

### Detailed Explanation

A **program** is a set of instructions that tells a computer what to do, and the language in which those instructions are written is a **programming language**. Since the 1940s these languages have developed through several **generations**, each one easier for humans than the previous.

**First generation (1GL) — machine language.** Instructions are written only with 0 and 1, for example `10110000 01100001`. The computer executes it directly, so it is the fastest form, but writing and correcting it is extremely hard for humans, and a program written for one processor may not run on another.

**Second generation (2GL) — assembly language.** Short symbolic codes called **mnemonics** replace binary patterns: `MOV`, `ADD`, `SUB`. It is easier to read than binary, but it is still tied to a particular processor, and the programmer must think about registers and memory addresses.

**Third generation (3GL) — high-level languages.** Languages such as C, C++, Java, Python and Pascal use English-like words (`if`, `while`, `printf`) and mathematical symbols. One high-level statement may become many machine instructions. Programs are portable — the same source code can run on different computers after translation. C, the language of this chapter, belongs to this generation.

**Fourth generation (4GL)** languages are closer to natural language and are often built for specific jobs, such as database query languages like SQL, where the user says *what* is wanted rather than *how* to get it. **Fifth generation (5GL)** languages are associated with artificial intelligence and logic-based problem solving, such as Prolog, where the computer is given facts and rules and works out conclusions.

Because the processor finally executes only machine code, every program written in assembly or a high-level language must be **translated**. The software that does this is a **language translator**, and there are three main kinds:

| Translator | Translates | How it works | Error reporting |
|---|---|---|---|
| Assembler | Assembly language → machine code | Converts mnemonic instructions into binary | Reports errors after assembling |
| Compiler | High-level language → machine code | Translates the **whole** source program at once and creates an executable/object file | Shows all syntax errors together after compilation |
| Interpreter | High-level language → machine code | Translates and executes **one line/statement at a time** | Stops at the first error it meets |

A useful comparison: a compiler is like translating a whole book before anyone reads it — translation takes time once, then reading is fast. An interpreter is like a person translating a speech sentence by sentence — starting is quick, but the same translation work repeats every time the program runs. C is normally a **compiled** language; Python is commonly run through an interpreter.

> **Bangla Tips:** মনে রাখো — 1GL = শুধু 0/1, 2GL = MOV/ADD জাতীয় সংক্ষিপ্ত কোড, 3GL = C/Java/Python-এর মতো English-ঘেঁষা ভাষা। Compiler পুরো প্রোগ্রাম একবারে, interpreter লাইন ধরে ধরে অনুবাদ করে — এই এক লাইনই পরীক্ষায় সবচেয়ে বেশি আসে।

> **Definition Box (সংজ্ঞা বাক্স)**
> - **Programming language (প্রোগ্রামিং ভাষা):** a set of rules and symbols used to write instructions for a computer.
> - **Machine language (যন্ত্রের ভাষা):** binary instructions (0 and 1) that the processor executes directly.
> - **Compiler (কম্পাইলার):** a translator that converts the entire high-level source program into machine code at once.
> - **Interpreter (ইন্টারপ্রেটার):** a translator that converts and executes a high-level program statement by statement.

### Worked Examples

**Example 1.** Classify each item by generation: (i) `11001010`, (ii) `ADD AX, BX`, (iii) `printf("Hello");`, (iv) an SQL query `SELECT name FROM students;`.
- **Answer:** (i) 1GL machine language — only 0 and 1. (ii) 2GL assembly language — mnemonic `ADD`. (iii) 3GL high-level language (C). (iv) 4GL — a query language that states what data is wanted.

**Example 2.** A student writes a C program, presses "Build and Run", and the screen shows three errors listed together; no output appears. Which translator was at work, and why was there no output?
- **Answer:** A compiler. It translated (checked) the whole program at once and reported all syntax errors together. Because compilation failed, no executable file was produced, so nothing could run and no output appeared.

**Example 3.** Why is a compiled program usually faster to run repeatedly than an interpreted one?
- **Answer:** Compilation translates the source code into machine code once and saves it; later runs execute that machine code directly. An interpreter must translate the statements again on every run, so repeated execution carries the translation cost each time.

```svg-spec
Figure: "Five generations, one journey" staircase diagram.
- Draw five rising steps from left to right labelled "1GL Machine (0/1)", "2GL Assembly (MOV, ADD)", "3GL High-level (C, Java)", "4GL Query (SQL)" and "5GL AI/Logic (Prolog)".
- Above the steps draw an arrow labelled "Easier for humans (মানুষের জন্য সহজ)"; below, a reverse arrow labelled "Closer to the machine (যন্ত্রের কাছাকাছি)".
- Under the staircase, draw three translator boxes: Assembler, Compiler (whole program at once), Interpreter (line by line), each with an arrow pointing to a small box labelled "Machine code".
- Use a gradient from dark grey on the left to bright teal on the right. Keep labels large and readable. This is a symbolic teaching diagram, not a photograph.
```

**Safe Practical Task:** On paper, write the same instruction "add 5 and 7" in three imaginary forms: binary-like code, a mnemonic form (for example `ADD 5, 7`), and a C statement. Under each, write one advantage and one disadvantage. No computer or internet is needed.

**⚠ Common Mistakes:**
- Saying a compiler translates line by line — that is the interpreter.
- Calling C a low-level or machine language; C is a high-level (3GL) language, even though it is close to hardware.
- Thinking assembly language runs directly on the processor; it still needs an assembler.

**Try Yourself:** A language lets a user write `FIND all students WHERE marks > 80` and the system itself decides how to search. Which generation does this resemble, and why?
- **Answer:** Fourth generation (4GL), because the user states *what* result is wanted instead of writing step-by-step *how* instructions, like SQL queries.

---

## Lesson 2: Algorithm and Flowchart — Planning Before Coding

**Objective (উদ্দেশ্য):** To write a clear step-by-step algorithm for a problem and represent the same logic with a flowchart using standard symbols.

**Key words:** algorithm = অ্যালগরিদম (ধাপে ধাপে সমাধান পদ্ধতি); flowchart = ফ্লোচার্ট (প্রবাহচিত্র); input = ইনপুট (তথ্য গ্রহণ); process = প্রক্রিয়াকরণ (হিসাব/কাজ); decision = সিদ্ধান্ত (হ্যাঁ/না যাচাই); output = আউটপুট (ফলাফল দেখানো)।

### Detailed Explanation

Good programmers do not start typing code immediately. First they plan the solution. An **algorithm** is a finite, ordered set of clear steps that solves a problem. A good algorithm is **definite** (each step is unambiguous), **finite** (it ends), **effective** (each step can actually be done), and it has defined **input** and **output**.

A **flowchart** is the pictorial form of an algorithm. Each kind of step has a standard symbol, and arrows show the direction of flow:

| Symbol (shape) | Name | Used for |
|---|---|---|
| Oval / rounded rectangle | Terminal | Start and Stop |
| Parallelogram | Input/Output | Reading data, printing result |
| Rectangle | Process | Calculation or assignment, e.g. `sum = a + b` |
| Diamond | Decision | A yes/no question, e.g. `marks >= 40?` |
| Arrows | Flow lines | Direction of execution |
| Small circle | Connector | Joining parts of a long flowchart |

**Example problem:** Read two numbers and print the larger one.

Algorithm:
1. Start.
2. Read two numbers, `a` and `b`.
3. If `a > b`, set `big = a`; otherwise set `big = b`.
4. Print `big`.
5. Stop.

In the flowchart, Start (oval) leads to a parallelogram "Read a, b", then to a diamond "a > b?". The **Yes** branch goes to a rectangle "big = a", the **No** branch to a rectangle "big = b". Both branches join and flow to a parallelogram "Print big", then to Stop (oval). Notice how the diamond is the only symbol with two exits — that is what makes a decision visible at a glance.

Algorithms and flowcharts are **language-independent**: the same plan can later be coded in C, Python or any other language. They also help us find logic errors before coding, because a wrong step is easier to spot in five numbered lines than inside fifty lines of code. When we later write the C program, each algorithm step becomes one or a few statements, and the flowchart's diamond becomes an `if–else`.

> **Bangla Tips:** Flowchart-এর আকৃতি মুখস্থ করো ছবি দিয়ে — ডিম্বাকৃতি (oval) = শুরু/শেষ, সামান্তরিক (parallelogram) = ইনপুট/আউটপুট, আয়তক্ষেত্র (rectangle) = হিসাব, হীরা-আকৃতি (diamond) = সিদ্ধান্ত। Diamond থেকে সবসময় দুটি রাস্তা বের হয়: Yes আর No।

> **Definition Box (সংজ্ঞা বাক্স)**
> - **Algorithm (অ্যালগরিদম):** a finite sequence of clear, ordered steps for solving a problem.
> - **Flowchart (ফ্লোচার্ট):** a diagram that represents an algorithm using standard symbols joined by flow lines.
> - **Decision symbol (সিদ্ধান্ত চিহ্ন):** the diamond shape used for a yes/no condition in a flowchart.

### Worked Examples

**Example 1.** Write an algorithm to find the average of three numbers.
- **Answer:** 1. Start. 2. Read `x`, `y`, `z`. 3. Compute `sum = x + y + z`. 4. Compute `avg = sum / 3`. 5. Print `avg`. 6. Stop. (Trace check: for 10, 20, 30 → sum = 60, avg = 20.)

**Example 2.** In a flowchart, a student draws the step "Is the number even?" inside a rectangle. What is wrong, and what should be used?
- **Answer:** A question with yes/no branches is a decision, so it must be drawn in a **diamond**, with the Yes and No flow lines leaving from its corners. A rectangle is only for a process such as a calculation.

**Example 3.** Write an algorithm to check whether a number is positive, negative or zero.
- **Answer:** 1. Start. 2. Read `n`. 3. If `n > 0`, print "Positive" and go to step 6. 4. Else if `n < 0`, print "Negative" and go to step 6. 5. Else print "Zero". 6. Stop. (Trace: n = −4 → step 3 false, step 4 true → prints "Negative".)

```svg-spec
Figure: Flowchart for "print the larger of two numbers".
- Top: oval labelled "Start". Arrow down to a parallelogram labelled "Read a, b".
- Arrow down to a diamond labelled "a > b?". From its right corner, an arrow labelled "Yes" to a rectangle "big = a"; from its bottom corner, an arrow labelled "No" to a rectangle "big = b".
- Both rectangles send arrows that join into one line leading to a parallelogram "Print big", then down to an oval "Stop".
- Colour terminals green, input/output blue, process orange, decision purple. Label Yes/No clearly. This is a symbolic teaching diagram.
```

**Safe Practical Task:** Draw, on paper, the flowchart for making a cup of tea with one decision ("Is the water boiling? — No: wait and check again; Yes: pour into the cup"). Label every symbol with its name. This practices decision loops without any computer.

**⚠ Common Mistakes:**
- Using a rectangle for input/output or a parallelogram for calculation.
- Forgetting Start and Stop terminals, or leaving a decision diamond with only one exit.
- Writing vague algorithm steps like "do the calculation" instead of the exact formula.

**Try Yourself:** Write an algorithm to convert a temperature from Celsius to Fahrenheit. (Formula: F = C × 9/5 + 32.)
- **Answer:** 1. Start. 2. Read `c`. 3. Compute `f = c * 9.0 / 5 + 32`. 4. Print `f`. 5. Stop. (Trace: c = 100 → f = 180 + 32 = 212.)

---

## Lesson 3: C Basics — Program Structure, Data Types, Variables and Operators

**Objective (উদ্দেশ্য):** To recognise the parts of a C program and to use data types, variables, constants and operators correctly.

**Key words:** variable = চলক (মান রাখার নাম দেওয়া জায়গা); constant = ধ্রুবক (অপরিবর্তনীয় মান); keyword = কীওয়ার্ড (সংরক্ষিত শব্দ); data type = ডেটা টাইপ (তথ্যের ধরন); operator = অপারেটর (ক্রিয়াচিহ্ন); identifier = শনাক্তকারী (নাম)।

### Detailed Explanation

C is a general-purpose, structured programming language developed at Bell Laboratories in the early 1970s (by Dennis Ritchie). It is small, fast and portable, which is why it is still taught first in many curricula. A minimal C program looks like this:

```c
#include <stdio.h>          // header file for printf/scanf

int main()                  // program execution starts here
{
    int age = 17;           // variable declaration with a value
    printf("Age = %d\n", age);
    return 0;               // 0 means successful ending
}
```

Output (traced by hand): `Age = 17` followed by a new line. The line `#include <stdio.h>` brings in declarations of standard input/output functions. `main()` is the function from which execution begins; statements inside `{ }` run one after another, and most statements end with a **semicolon** `;`. Text after `//` is a **comment** — ignored by the compiler, written for human readers.

**Keywords and identifiers.** C reserves words such as `int`, `float`, `char`, `if`, `else`, `for`, `while`, `return`, `void` for its own grammar; these **keywords** cannot be used as names. Names we invent for variables and functions are **identifiers**. An identifier may contain letters, digits and underscore `_`, must not begin with a digit, and C is **case-sensitive**: `marks`, `Marks` and `MARKS` are three different names.

**Data types.** A variable's type decides what kind of value it stores and how much memory it uses:

| Data type | Stores | Example | Typical size* | Format specifier |
|---|---|---|---|---|
| `char` | single character | `'A'` | 1 byte | `%c` |
| `int` | whole number | `250` | 4 bytes | `%d` |
| `float` | decimal number | `3.14` | 4 bytes | `%f` |
| `double` | decimal number, more precision | `3.14159265` | 8 bytes | `%lf` |

\*Sizes are typical on modern systems and can vary by compiler; the order char < int/float < double is the idea to remember.

A **variable** is a named memory location whose value can change: `int total = 0;` declares it, and `total = total + 5;` changes it. A **constant** never changes during execution; we can write one with `const float PI = 3.1416;` or simply use a literal value such as `100` or `'A'` in code.

**Operators** perform operations on values (operands):

| Group | Operators | Meaning / example |
|---|---|---|
| Arithmetic | `+  -  *  /  %` | add, subtract, multiply, divide, remainder: `17 % 5` = 2 |
| Relational | `<  >  <=  >=  ==  !=` | compare; result is true (1) or false (0): `5 == 5` is true |
| Logical | `&&  \|\|  !` | AND, OR, NOT: `(a > 0) && (a < 10)` |
| Assignment | `=  +=  -=  *=  /=` | `x += 3` means `x = x + 3` |
| Increment/Decrement | `++  --` | increase/decrease by 1: `i++` |

Two traps deserve attention. First, **integer division**: in C, `7 / 2` gives `3`, not `3.5`, because both operands are integers and the fraction is discarded; write `7.0 / 2` to get `3.5`. Second, `=` assigns a value while `==` compares two values — confusing them is the most famous beginner error in C. Operator **precedence** also matters: `2 + 3 * 4` is `14`, because `*` is done before `+`; use brackets, `(2 + 3) * 4` = `20`, to force your own order.

> **Bangla Tips:** `%` মানে ভাগশেষ (remainder): 17 % 5 = 2। দুটি পূর্ণসংখ্যার ভাগে ভগ্নাংশ হারিয়ে যায় — 7/2 = 3। আর মনে রাখো: `=` মানে মান বসানো, `==` মানে তুলনা করা।

> **Definition Box (সংজ্ঞা বাক্স)**
> - **Variable (চলক):** a named memory location whose stored value may change during execution.
> - **Constant (ধ্রুবক):** a value that does not change during execution.
> - **Keyword (কীওয়ার্ড):** a reserved word of C with a fixed meaning, unusable as an identifier.
> - **Operator (অপারেটর):** a symbol that performs an operation on one or more operands.

### Worked Examples

**Example 1.** Trace the program and write the output.

```c
#include <stdio.h>
int main()
{
    int a = 17, b = 5;
    printf("%d %d %d\n", a / b, a % b, a + b * 2);
    return 0;
}
```

- **Answer:** `a / b` = 17/5 = 3 (integer division). `a % b` = 2 (remainder). `a + b * 2` = 17 + 10 = 27 (`*` before `+`). Output: `3 2 27`.

**Example 2.** Which of these are valid identifiers? (i) `2ndMarks` (ii) `total_marks` (iii) `float` (iv) `student-name` (v) `RollNo`
- **Answer:** Valid: (ii) `total_marks` and (v) `RollNo`. Invalid: (i) begins with a digit; (iii) `float` is a keyword; (iv) contains a hyphen, which C reads as minus.

**Example 3.** If `int x = 10;` then `x += 5; x++;` — what is the final value of `x`? Also state the value of `(x > 12) && (x < 20)` after these statements.
- **Answer:** `x += 5` makes x = 15; `x++` makes x = 16. Now `x > 12` is true and `x < 20` is true, so the AND result is true (1).

```svg-spec
Figure: "A variable is a labelled box" diagram.
- Draw four boxes in a row labelled "int age = 17", "float price = 99.50", "char grade = 'A'" and "const float PI = 3.1416", each box drawn like a memory cell with the value inside and the name on a tag above.
- Above the first three boxes draw a curved arrow labelled "value can change (মান বদলাতে পারে)"; above the const box draw a padlock labelled "fixed (স্থির)".
- Below, draw an operator strip: +  −  ×  ÷  %  ==  &&  ++ with small Bangla labels (যোগ, বিয়োগ, গুণ, ভাগ, ভাগশেষ, সমান কি না, এবং, এক বাড়াও).
- Use blue for variable boxes, grey with a lock for the constant, orange for the operator strip. Symbolic teaching diagram.
```

**Safe Practical Task:** On paper, make a table of five things about yourself (age, height, first letter of your name, number of subjects, average marks) and write a suitable C declaration for each, choosing the data type and a valid identifier. Justify each type in one line.

**⚠ Common Mistakes:**
- Forgetting the semicolon `;` at the end of a statement.
- Expecting `7 / 2` to give 3.5 in integer arithmetic.
- Using a keyword like `int` or `for` as a variable name.
- Writing character values with double quotes: `'A'` is a char, `"A"` is a string.

**Try Yourself:** Trace: `int p = 8, q = 3; printf("%d", p % q + p / q);` What is printed?
- **Answer:** `p % q` = 2, `p / q` = 2, sum = 4. Output: `4`.

---

## Lesson 4: Input and Output in C — printf() and scanf()

**Objective (উদ্দেশ্য):** To display results with `printf()` and read data with `scanf()`, using the correct format specifier for each data type.

**Key words:** format specifier = ফরম্যাট স্পেসিফায়ার (মান ছাপানোর ধরন-চিহ্ন); escape sequence = এস্কেপ সিকোয়েন্স (বিশেষ চিহ্ন, যেমন নতুন লাইন); address = ঠিকানা (মেমোরিতে অবস্থান); prompt = প্রম্পট (ইনপুট চাওয়ার বার্তা); string = স্ট্রিং (অক্ষরের সারি/বাক্য)।

### Detailed Explanation

A useful program usually takes **input**, processes it, and shows **output**. In C, the standard library functions for this are `printf()` for output and `scanf()` for input, declared in `<stdio.h>`.

**Output with printf().** The first argument is a **format string** in double quotes. Ordinary characters are printed as they are; a **format specifier** beginning with `%` is replaced by the value of the matching argument after the string:

```c
int marks = 85;
float avg = 72.5;
char grade = 'A';
printf("Marks = %d, Average = %.1f, Grade = %c\n", marks, avg, grade);
```

Traced output: `Marks = 85, Average = 72.5, Grade = A`. Here `%d` prints an integer, `%.1f` prints a float with one digit after the decimal point, and `%c` prints a character. The sequence `\n` is an **escape sequence** meaning "new line"; `\t` means a tab space. To print a percent sign itself, write `%%`.

**Input with scanf().** `scanf()` reads typed values and stores them into variables. Its format string contains specifiers, and each variable must be preceded by `&`, the **address-of** operator, because `scanf` needs to know *where* in memory to store the value:

```c
int a, b;
printf("Enter two numbers: ");
scanf("%d %d", &a, &b);
printf("Sum = %d\n", a + b);
```

If the user types `12 30`, then `a` becomes 12, `b` becomes 30, and the traced output is `Sum = 42`. The printed message before `scanf` is called a **prompt**; without it, the user sees a blank screen and does not know what to type.

| Data type | printf specifier | scanf specifier | Example |
|---|---|---|---|
| `int` | `%d` | `%d` | `scanf("%d", &n);` |
| `float` | `%f` | `%f` | `scanf("%f", &price);` |
| `double` | `%f` or `%lf` | `%lf` | `scanf("%lf", &area);` |
| `char` | `%c` | `%c` | `scanf(" %c", &grade);` |
| string (char array) | `%s` | `%s` | `scanf("%s", name);` |

Note the small space before `%c` in `scanf(" %c", ...)`: it skips leftover whitespace/newline from earlier input, a classic source of "my character input was skipped" bugs. Also note that a string variable (an array of characters) is passed to `scanf` **without** `&`, because the array name already gives its starting address; this is explained further in Lesson 6.

Formatting can make output neat: `%5d` reserves a field of width 5 (right-aligned), and `%.2f` fixes two decimal places — exactly what money values need. For example, `printf("|%5d|%.2f|\n", 42, 3.1416);` prints `|   42|3.14|`.

> **Bangla Tips:** scanf-এ variable-এর আগে `&` দিতেই হবে (string ছাড়া) — এটা ভুলে যাওয়া সবচেয়ে সাধারণ ভুল। মনে রাখো: `%d` পূর্ণসংখ্যা, `%f` দশমিক, `%c` একটি অক্ষর, `%s` বাক্য/শব্দ, `\n` নতুন লাইন।

> **Definition Box (সংজ্ঞা বাক্স)**
> - **Format specifier (ফরম্যাট স্পেসিফায়ার):** a `%` code in a format string that tells printf/scanf the type of a value, e.g. `%d`, `%f`, `%c`.
> - **Escape sequence (এস্কেপ সিকোয়েন্স):** a backslash code such as `\n` (new line) or `\t` (tab) representing a special character.
> - **Address-of operator `&`:** gives the memory address of a variable, required by `scanf()` for ordinary variables.

### Worked Examples

**Example 1.** The user types `7.5` when the program below runs. Trace the output.

```c
#include <stdio.h>
int main()
{
    float r, area;
    printf("Enter radius: ");
    scanf("%f", &r);
    area = 3.1416 * r * r;
    printf("Area = %.2f\n", area);
    return 0;
}
```

- **Answer:** r = 7.5; area = 3.1416 × 7.5 × 7.5 = 3.1416 × 56.25 = 176.715. With `%.2f` it prints rounded to two decimals: `Area = 176.72` (after the prompt `Enter radius: `).

**Example 2.** Find and correct the errors: `int n; scanf("%d", n); printf("You entered %f", n);`
- **Answer:** Two errors. (1) `scanf` needs the address: `scanf("%d", &n);`. (2) `n` is an `int`, so printf must use `%d`, not `%f`: `printf("You entered %d", n);`.

**Example 3.** What exactly is printed by `printf("A\tB\nC%%\n");`?
- **Answer:** First line: `A`, a tab gap, then `B`. Then a new line with `C%` (because `%%` prints one percent sign), then a final new line.

```svg-spec
Figure: "printf and scanf — two directions" diagram.
- Left: a keyboard icon with an arrow labelled "scanf() — input (ইনপুট)" pointing into a computer box containing two variable cells "a" and "b".
- Right: the same computer box with an arrow labelled "printf() — output (আউটপুট)" pointing to a monitor showing "Sum = 42".
- Under the keyboard arrow, show the code scanf("%d %d", &a, &b); with the & symbols circled and labelled "address (ঠিকানা)".
- Under the monitor, show printf("Sum = %d\n", a + b); with %d circled and labelled "format specifier".
- Blue for input side, green for output side, red circles for the highlighted symbols. Symbolic teaching diagram.
```

**Safe Practical Task:** On paper, design the input/output screen of a "result calculator": write the prompts a user should see, the variables and types needed, and the exact `scanf` and `printf` lines. Exchange with a partner and check each other's `&` signs and specifiers.

**⚠ Common Mistakes:**
- Omitting `&` before variables in `scanf()` (except strings).
- Mismatching specifier and type, such as `%d` for a float.
- Forgetting `\n`, so all output crowds onto one line.
- Reading a `char` right after a number without the leading space in `" %c"`.

**Try Yourself:** The user types `4 9`. Trace: `int x, y; scanf("%d %d", &x, &y); printf("%d %d %d\n", x + y, x * y, y - x);`
- **Answer:** x = 4, y = 9 → sum 13, product 36, difference 5. Output: `13 36 5`.

---

## Lesson 5: Conditions and Loops — Decisions and Repetition

**Objective (উদ্দেশ্য):** To control program flow with `if–else`, `switch` and the three loops, and to trace such programs accurately.

**Key words:** condition = শর্ত; branch = শাখা (বিকল্প পথ); loop = লুপ (পুনরাবৃত্তি); iteration = একবার ঘূর্ণন; counter = গণনাকারী চলক; infinite loop = অনন্ত লুপ (কখনো থামে না এমন লুপ)।

### Detailed Explanation

So far our programs ran straight from top to bottom. Real problems need **selection** (choose a path) and **repetition** (do something many times).

**if and if–else.** The statement(s) after `if (condition)` run only when the condition is true (non-zero). With `else`, exactly one of the two branches runs:

```c
int marks = 72;
if (marks >= 40)
    printf("Pass\n");
else
    printf("Fail\n");
```

Traced: 72 >= 40 is true, so it prints `Pass`. When several ranges must be tested, use an **else-if ladder**:

```c
if (marks >= 80)      printf("A+\n");
else if (marks >= 70) printf("A\n");
else if (marks >= 60) printf("A-\n");
else if (marks >= 40) printf("Pass\n");
else                  printf("Fail\n");
```

For marks = 72, the first test fails, the second succeeds, so it prints `A` and skips the rest. Order matters: test from the highest range downwards.

**switch.** When one integer/character value must be compared with many fixed options, `switch` is cleaner than a long ladder:

```c
int day = 3;
switch (day) {
    case 1: printf("Saturday\n"); break;
    case 2: printf("Sunday\n");   break;
    case 3: printf("Monday\n");   break;
    default: printf("Other day\n");
}
```

Traced: day = 3 matches `case 3`, prints `Monday`, and `break` exits the switch. Without `break`, execution would **fall through** into the following cases — sometimes intended, usually a bug.

**Loops.** A loop repeats a block while a condition holds. C has three forms:

| Loop | Shape | Condition checked | Runs at least once? | Typical use |
|---|---|---|---|---|
| `for` | `for (init; condition; update)` | before each iteration | No | known number of repetitions |
| `while` | `while (condition) { ... }` | before each iteration | No | unknown count, condition first |
| `do–while` | `do { ... } while (condition);` | after each iteration | Yes | menu/input that must run once |

```c
int i, sum = 0;
for (i = 1; i <= 5; i++)
    sum = sum + i;
printf("Sum = %d\n", sum);
```

Hand trace: i=1 → sum=1; i=2 → sum=3; i=3 → sum=6; i=4 → sum=10; i=5 → sum=15; i=6 → condition false, loop ends. Output: `Sum = 15`. The variable `i` is the **counter**; `sum` is an **accumulator** that collects the total. The same logic with `while` needs initialisation before the loop and the update inside it — forgetting the update creates an **infinite loop** that never ends. Two control words help inside loops: `break` leaves the loop immediately, and `continue` skips the rest of the current iteration and moves to the next.

> **Bangla Tips:** for loop-এর তিন অংশ মনে রাখো — শুরু (initialisation), শর্ত (condition), বাড়ানো/কমানো (update)। do–while অন্তত একবার চলবেই, কারণ শর্ত যাচাই হয় শেষে। switch-এ প্রতিটি case-এর পর `break` না দিলে পরের case-ও চলবে।

> **Definition Box (সংজ্ঞা বাক্স)**
> - **Condition (শর্ত):** an expression that is true (non-zero) or false (zero), controlling selection or repetition.
> - **Loop (লুপ):** a structure that repeats a block of statements while its condition remains true.
> - **Infinite loop (অনন্ত লুপ):** a loop whose condition never becomes false, so it never terminates.

### Worked Examples

**Example 1.** Trace and give the output.

```c
int n = 27;
if (n % 2 == 0)
    printf("Even\n");
else
    printf("Odd\n");
```

- **Answer:** 27 % 2 = 1, so `1 == 0` is false; the else branch runs. Output: `Odd`.

**Example 2.** Trace the loop and give the output.

```c
int i = 1, product = 1;
while (i <= 4) {
    product = product * i;
    i++;
}
printf("%d\n", product);
```

- **Answer:** i=1 → product=1, i=2; i=2 → product=2, i=3; i=3 → product=6, i=4; i=4 → product=24, i=5; condition false. Output: `24` (this is 4! = 24).

**Example 3.** A `do–while` loop starts with `int x = 10; do { printf("%d ", x); x++; } while (x < 10);` What is printed, and how would a plain `while` differ?
- **Answer:** The body runs once before checking: prints `10 `, x becomes 11, condition `11 < 10` is false, loop ends. Output: `10 `. A plain `while (x < 10)` would check first, find it false, and print nothing.

```svg-spec
Figure: "Decision diamond and loop circle" combined diagram.
- Left half: a diamond labelled "marks >= 40?" with a green Yes arrow to a box "Print Pass" and a red No arrow to a box "Print Fail"; both boxes join to an oval "End".
- Right half: a rounded rectangle "i = 1, sum = 0", then a diamond "i <= 5?", a Yes arrow down to a box "sum = sum + i; i++" with a curved arrow looping back up to the diamond, and a No arrow right to a box "Print sum".
- Label the curved arrow "repeat (পুনরাবৃত্তি)" and the diamond exits "Yes/No".
- Purple for diamonds, orange for process boxes, green/red for Yes/No arrows. Symbolic teaching diagram.
```

**Safe Practical Task:** On paper, hand-trace `for (i = 10; i >= 1; i -= 3) printf("%d ", i);` in a table with columns i, condition true/false, printed value. Then write the same loop using `while`. (Check yourself: it prints `10 7 4 1 `.)

**⚠ Common Mistakes:**
- Writing `if (marks = 40)` with one `=` — this assigns instead of comparing.
- Putting a semicolon right after `if (condition);` or `for (...);`, making the body empty.
- Forgetting the counter update inside a `while` loop → infinite loop.
- Missing `break` in `switch` cases, causing fall-through.

**Try Yourself:** Trace: `int s = 0; for (int i = 2; i <= 10; i += 2) s += i; printf("%d\n", s);`
- **Answer:** i takes 2, 4, 6, 8, 10; s = 2+4+6+8+10 = 30. Output: `30`.

---

## Lesson 6: Arrays and Functions — Many Values, Reusable Parts

**Objective (উদ্দেশ্য):** To store and process collections of values in one-dimensional arrays, and to divide programs into user-defined functions.

**Key words:** array = অ্যারে (একই নামে অনেক মানের সারি); index = ইনডেক্স (অবস্থান নম্বর); element = উপাদান (অ্যারের একটি মান); function = ফাংশন (নাম দেওয়া কাজের অংশ); argument = আর্গুমেন্ট (ফাংশনে পাঠানো মান); return value = রিটার্ন মান (ফাংশন থেকে ফেরত আসা ফল)।

### Detailed Explanation

Suppose we must store the marks of 50 students. Declaring `mark1, mark2, ... mark50` is clumsy and cannot be processed by a loop. An **array** solves this: it is a collection of elements of the **same data type**, stored in consecutive memory locations under **one name**, each element reached by an **index** number.

```c
int marks[5] = {78, 85, 92, 66, 88};
printf("%d %d\n", marks[0], marks[4]);
```

Traced output: `78 88`. The declaration `int marks[5]` reserves five integer cells. Crucially, **indexing starts at 0**: the elements are `marks[0]` to `marks[4]`. There is no `marks[5]` — using it reads outside the array, a dangerous error C will not always warn about. Because indices are numbers, a loop can visit every element:

```c
int marks[5] = {78, 85, 92, 66, 88};
int i, sum = 0, big = marks[0];
for (i = 0; i < 5; i++) {
    sum = sum + marks[i];
    if (marks[i] > big)
        big = marks[i];
}
printf("Sum = %d, Average = %.1f, Highest = %d\n", sum, sum / 5.0, big);
```

Hand trace: sum grows 78 → 163 → 255 → 321 → 409. `big` starts at 78, rises to 85, then 92, and stays 92. Average = 409 / 5.0 = 81.8. Output: `Sum = 409, Average = 81.8, Highest = 92`. Note `sum / 5.0` uses a decimal divisor so the average is not truncated by integer division. A **character array** ending with the null character `'\0'` forms a **string**: `char name[20] = "Sakib";` stores S, a, k, i, b, '\0'; it is printed with `%s` and read with `scanf("%s", name)` — no `&`, as noted in Lesson 4.

**Functions.** A **function** is a named block of code that performs one task and can be called whenever needed, instead of copying the same code again and again. We already use library functions (`printf`, `scanf`); now we write our own. A function definition states its **return type**, name, **parameters** in brackets, and body:

```c
#include <stdio.h>

int square(int n)          // definition: takes an int, returns an int
{
    return n * n;
}

int main()
{
    int result = square(9);   // call with argument 9
    printf("Square = %d\n", result);
    printf("Square = %d\n", square(12));
    return 0;
}
```

Traced: `square(9)` returns 81; `square(12)` returns 144. Output: `Square = 81` then `Square = 144`. The value passed in the call is the **argument**; the variable receiving it in the definition is the **parameter**. Functions fall into four common patterns:

| Pattern | Example heading | Use |
|---|---|---|
| No argument, no return | `void greet()` | print a fixed message |
| Argument, no return | `void show(int n)` | display/process a given value |
| No argument, with return | `int getRoll()` | produce a value from inside |
| Argument and return | `int square(int n)` | compute and hand back a result |

`void` means "returns nothing". Variables declared inside a function are **local** — visible only there. A special case is **recursion**, where a function calls itself with a smaller input until a stopping (base) condition is reached; for example factorial: `fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 24`. Recursion is elegant but must always have a base case, otherwise it calls itself forever, like an infinite loop.

Dividing a program into functions — each doing one job, like `inputMarks()`, `findAverage()`, `printResult()` — is called **modular programming**. It makes programs easier to write, test, correct and reuse, the same reason a big building is built room by room rather than as one giant hall.

> **Bangla Tips:** Array-এর index শুরু হয় 0 থেকে — 5টি element মানে index 0,1,2,3,4; `marks[5]` বলে কিছু নেই। Function মানে নাম দেওয়া ছোট কাজ: একবার লিখে বারবার ডাকা (call) যায়। `void` মানে ফাংশন কিছু ফেরত দেয় না।

> **Definition Box (সংজ্ঞা বাক্স)**
> - **Array (অ্যারে):** a collection of elements of the same data type stored under one name and accessed by index.
> - **Index (ইনডেক্স):** the position number of an array element, starting from 0 in C.
> - **Function (ফাংশন):** a named, reusable block of code that performs a specific task.
> - **Recursion (রিকার্শন):** a technique in which a function calls itself with a smaller input until a base condition stops it.

### Worked Examples

**Example 1.** Trace and give the output.

```c
int a[4] = {5, 10, 15, 20};
int i;
for (i = 3; i >= 0; i--)
    printf("%d ", a[i]);
printf("\n");
```

- **Answer:** i runs 3, 2, 1, 0, printing the elements in reverse order: `20 15 10 5 `.

**Example 2.** Write a function that returns the larger of two integers, and show a call.
- **Answer:**
  ```c
  int larger(int x, int y)
  {
      if (x > y)
          return x;
      else
          return y;
  }
  ```
  Call: `printf("%d\n", larger(45, 78));` → traced: 45 > 78 is false, returns 78, prints `78`.

**Example 3.** Given `int data[6] = {12, 7, 25, 7, 30, 18};`, a loop counts how many elements are greater than 15. Trace the count.
- **Answer:** 12 → no (0); 7 → no; 25 → yes (1); 7 → no; 30 → yes (2); 18 → yes (3). Final count = 3.

```svg-spec
Figure: "Array cells and a function machine" two-part diagram.
- Top: five joined boxes in a row labelled with values 78, 85, 92, 66, 88; above them the shared name "marks"; below each box its index marks[0] to marks[4], with index 0 highlighted and captioned "index starts at 0 (index শুরু 0 থেকে)".
- Bottom: a machine-like rounded box labelled "square(n)"; an arrow entering from the left labelled "argument 9", the formula "return n × n" inside, and an arrow leaving to the right labelled "return value 81".
- Blue for array cells, orange highlight for index 0, teal for the function machine. Symbolic teaching diagram.
```

**Safe Practical Task:** On paper, take the daily temperatures of one week (invent seven values), store them in an array declaration, and hand-trace a loop that finds the sum, average and highest temperature, showing the value of each variable after every iteration in a table.

**⚠ Common Mistakes:**
- Starting array indices from 1, or accessing `a[5]` in a 5-element array.
- Mixing data types in one array; all elements share one type.
- Defining a function but never calling it, or calling it with the wrong number of arguments.
- Writing recursion without a base case.

**Try Yourself:** Trace: `int v[3] = {4, 9, 6}; printf("%d\n", v[0] + v[2] * v[1]);`
- **Answer:** v[0]=4, v[2]=6, v[1]=9; `*` first: 6×9=54; 4+54=58. Output: `58`.

---

## Chapter Summary and Revision Note

Programming languages grew from binary machine code (1GL) through assembly (2GL) to high-level languages like C (3GL), query languages (4GL) and AI/logic languages (5GL). Assemblers, compilers and interpreters translate our code into machine code — a compiler all at once, an interpreter statement by statement. Before coding, we plan with an algorithm and draw it as a flowchart with standard symbols. A C program starts at `main()`, uses typed variables, constants, keywords and operators, reads with `scanf()` (remember `&`) and prints with `printf()` (remember format specifiers). Selection uses `if–else` and `switch`; repetition uses `for`, `while` and `do–while`. Arrays store many same-type values under one name with indices from 0, and functions split a program into reusable named parts, with recursion as the self-calling special case.

### Revision Note Table

| Topic | Must remember | One-line example |
|---|---|---|
| Generations | 1GL binary, 2GL assembly, 3GL C/Java, 4GL SQL, 5GL Prolog | C is 3GL |
| Translators | Compiler = whole program; interpreter = line by line | C is compiled |
| Flowchart | Oval start/stop, parallelogram I/O, rectangle process, diamond decision | Diamond has Yes/No exits |
| Data types | char, int, float, double | `int age = 17;` |
| Operators | `%` remainder; `=` assign, `==` compare; integer division truncates | `7 / 2` = 3, `7 % 5` = 2 |
| I/O | printf specifiers; scanf needs `&` (except strings) | `scanf("%d", &n);` |
| Condition | else-if ladder from highest range; switch needs break | marks ≥ 80 → A+ |
| Loops | for/while check first; do–while runs at least once | sum 1..5 = 15 |
| Array | Same type, one name, index from 0 | `marks[0]` is first |
| Function | Return type, name, parameters, return; void = no return | `int square(int n)` |

### Key Terms Table

| Term | বাংলা অর্থ | Short meaning |
|---|---|---|
| Machine language | যন্ত্রের ভাষা | Binary 0/1 instructions |
| Compiler | কম্পাইলার | Translates whole program at once |
| Interpreter | ইন্টারপ্রেটার | Translates statement by statement |
| Algorithm | অ্যালগরিদম | Ordered steps to solve a problem |
| Flowchart | ফ্লোচার্ট | Diagram form of an algorithm |
| Variable | চলক | Named storage whose value can change |
| Constant | ধ্রুবক | Value that never changes |
| Operator | অপারেটর | Symbol performing an operation |
| Loop | লুপ | Repetition while condition is true |
| Array | অ্যারে | Same-type values under one name |
| Index | ইনডেক্স | Position number, from 0 |
| Function | ফাংশন | Named reusable block of code |
| Recursion | রিকার্শন | Function calling itself |

### Exam Tips (পরীক্ষার কৌশল)

- In trace/output questions, make a small table of variable values after each line; never guess the output directly.
- Check three things in every C snippet first: semicolons, `=` versus `==`, and integer division.
- In flowchart questions, label Yes/No on decision exits and always include Start and Stop.
- For array questions, write the indices 0, 1, 2, … under the values before tracing the loop.
- When writing a function, decide the pattern first: does it need arguments? Must it return a value? Then choose the heading.

---

## Practice Exercises (অনুশীলনী)

1. Classify FORTRAN, `MOV AX, 5`, `1010`, SQL and Prolog by generation. *(Answer: 3GL, 2GL, 1GL, 4GL, 5GL.)*
2. Write an algorithm to find the smallest of three numbers. *(Answer outline: read a, b, c; set small = a; if b < small, small = b; if c < small, small = c; print small.)*
3. Draw the flowchart of Exercise 2 using two decision diamonds. *(Answer: Start → Read a,b,c → small=a → diamond b<small? → maybe small=b → diamond c<small? → maybe small=c → Print small → Stop.)*
4. Trace: `int a = 20, b = 6; printf("%d %d %d\n", a / b, a % b, a - b * 2);` *(Answer: 3 2 8.)*
5. Which are valid identifiers: `marks_2026`, `2026marks`, `total marks`, `while`, `avgMark`? *(Answer: valid — `marks_2026`, `avgMark`.)*
6. Write C statements to read a float `price` and print it with two decimal places. *(Answer: `scanf("%f", &price); printf("%.2f\n", price);`)*
7. Trace: `int i, s = 0; for (i = 1; i <= 20; i++) if (i % 5 == 0) s += i; printf("%d\n", s);` *(Answer: multiples of 5: 5+10+15+20 = 50.)*
8. What does `int day = 2; switch(day){ case 1: printf("Sat"); case 2: printf("Sun"); case 3: printf("Mon"); break; default: printf("Other"); }` print, and why? *(Answer: `SunMon` — missing break after case 2 causes fall-through to case 3.)*
9. Given `int a[5] = {3, 8, 1, 9, 4};`, trace a loop that finds the smallest element. *(Answer: smallest starts 3 → 1 after third element → final 1.)*
10. Write a function `int cube(int n)` returning n³ and a call printing cube of 5. *(Answer: `return n*n*n;` call `printf("%d\n", cube(5));` prints 125.)*

---

## MCQ (বহুনির্বাচনি প্রশ্ন)

**1.** Which language is executed directly by the processor without translation?
a) Assembly language  b) Machine language  c) C  d) SQL
**Answer: b.** Machine language is binary code the processor executes directly; all others need translation.

**2.** A compiler differs from an interpreter because a compiler—
a) translates the whole program at once  b) translates one line at a time  c) needs no source code  d) runs only on mobile phones
**Answer: a.** The compiler converts the entire source program into machine code in one go; line-by-line translation is the interpreter's method.

**3.** In a flowchart, a yes/no question is drawn inside a—
a) rectangle  b) parallelogram  c) diamond  d) oval
**Answer: c.** The diamond is the decision symbol, with Yes and No exits.

**4.** Which of the following is a valid C identifier?
a) `2total`  b) `total-marks`  c) `float`  d) `total_marks`
**Answer: d.** Identifiers may contain letters, digits and underscore but cannot start with a digit, contain a hyphen, or be a keyword.

**5.** In C, the value of `19 % 4` is—
a) 3  b) 4  c) 4.75  d) 1
**Answer: a.** 19 = 4×4 + 3, so the remainder is 3.

**6.** What is printed by `printf("%d", 9 / 2);`?
a) 4.5  b) 4  c) 5  d) 4.0
**Answer: b.** Both operands are integers, so integer division discards the fraction: 9/2 = 4.

**7.** Which statement correctly reads an integer into `n`?
a) `scanf("%d", n);`  b) `scanf("%f", &n);`  c) `scanf("%d", &n);`  d) `printf("%d", &n);`
**Answer: c.** scanf needs the `%d` specifier for int and the address `&n`.

**8.** The escape sequence for a new line in printf is—
a) `\n`  b) `\t`  c) `%%`  d) `\0`
**Answer: a.** `\n` moves output to a new line; `\t` is tab, `%%` prints %, `\0` ends a string.

**9.** Which loop is guaranteed to execute its body at least once?
a) `for`  b) `while`  c) nested `for`  d) `do–while`
**Answer: d.** do–while checks its condition after the body, so the body runs once before any check.

**10.** Trace: `int s = 0; for (int i = 1; i <= 4; i++) s += i * i;` Final value of `s`?
a) 10  b) 30  c) 20  d) 16
**Answer: b.** s = 1 + 4 + 9 + 16 = 30.

**11.** If `int a[5] = {10, 20, 30, 40, 50};`, the value of `a[2]` is—
a) 20  b) 40  c) 30  d) 10
**Answer: c.** Indices start at 0: a[0]=10, a[1]=20, a[2]=30.

**12.** In a `switch` statement, the purpose of `break` is to—
a) exit the switch after a case  b) start the switch  c) declare a case  d) repeat a case
**Answer: a.** Without break, execution falls through into the next case.

**13.** A function that returns nothing has return type—
a) `int`  b) `void`  c) `char`  d) `return`
**Answer: b.** `void` declares that the function hands back no value.

**14.** Which operator means "not equal to" in C?
a) `<>`  b) `=`  c) `!=`  d) `==`
**Answer: c.** `!=` is not-equal; `==` tests equality and `=` assigns.

**15.** Recursion must always contain—
a) an array  b) a switch  c) a global variable  d) a base (stopping) condition
**Answer: d.** Without a base case the function calls itself forever.

---

## Short Questions (সংক্ষিপ্ত প্রশ্ন)

1. **Distinguish between compiler and interpreter.** *(Answer: A compiler translates the whole source program into machine code at once and reports all syntax errors together; an interpreter translates and executes statement by statement and stops at the first error. Compiled programs run faster on repetition; interpreted programs start sooner.)*
2. **Why is C called a high-level language although it can work close to hardware?** *(Answer: C uses English-like keywords and structured statements (3GL features) and is portable across machines after compilation; its low-level features such as pointers are an extra capability, not its basic level.)*
3. **State four properties of a good algorithm.** *(Answer: definite/unambiguous steps; finite number of steps; effective, doable steps; clearly defined input and output.)*
4. **Why does `scanf()` need `&` before a variable?** *(Answer: scanf must store the typed value into the variable's memory location, so it needs the variable's address, given by the address-of operator `&`. Strings are the exception because an array name already gives its starting address.)*
5. **Explain integer division with an example and say how to get a decimal result.** *(Answer: When both operands are integers, C discards the fraction: 7/2 = 3. Making one operand decimal, 7.0/2, gives 3.5.)*
6. **Differentiate between `while` and `do–while` loops.** *(Answer: while checks the condition before the body, so the body may run zero times; do–while checks after the body, so the body runs at least once.)*
7. **Why are arrays better than separate variables for 50 students' marks?** *(Answer: One name with indices lets a loop process all values uniformly — sum, average, highest — with a few lines of code, instead of writing separate statements for mark1…mark50.)*
8. **What is modular programming? Give two advantages.** *(Answer: Dividing a program into functions, each doing one task. Advantages: easier testing and correction of each part, and reuse of the same function many times without rewriting code.)*

---

## Creative Questions (সৃজনশীল প্রশ্ন)

### Creative Question 1
**Stimulus (উদ্দীপক):** Rafi wrote a C program to calculate the total price of items in his father's shop. When he pressed "Build and Run", the screen listed four errors at once and produced no output. After fixing them, the program ran instantly every time. His friend Tanvir, writing in Python, saw his program start immediately but stop at the first error line.

**ক) (Knowledge)** Which translator does C normally use?
**Answer:** A compiler.

**খ) (Understanding)** Why did Rafi's program show all four errors together with no output?
**Answer:** The compiler checks and translates the whole source program at once, so it reports all syntax errors together. Because compilation failed, no executable file was created, and therefore nothing could run to produce output.

**গ) (Application)** Identify the translator Tanvir's Python used and explain its behaviour in the stimulus.
**Answer:** An interpreter. It translated and executed the program statement by statement, so it started immediately; when it reached the first erroneous line it could not proceed, so execution stopped there and later errors were not yet reported.

**ঘ) (Higher ability)** "For a shop program that will run hundreds of times a day, Rafi's translation method is the better choice." Justify.
**Answer:** With a compiler, translation cost is paid once and an executable machine-code file is produced; every later run executes that file directly at full speed. An interpreter would re-translate the statements on each of the hundreds of daily runs, wasting time. The compiler also checks the whole program before use, so errors are found before customers are served. Hence, for repeated production use, compilation is faster and safer, while interpretation suits quick testing and learning.

### Creative Question 2
**Stimulus (উদ্দীপক):** A teacher wants a program that reads a student's marks and prints the grade: 80 or above "A+", 70–79 "A", 60–69 "A−", 40–59 "Pass", below 40 "Fail". A student wrote the tests in the order `marks >= 40` first, then `marks >= 60`, `marks >= 70`, `marks >= 80`, and found that a student with 85 was shown only "Pass".

**ক) (Knowledge)** Which C structure is used to test a series of ranges like this?
**Answer:** An else-if ladder (`if … else if … else`).

**খ) (Understanding)** Why did 85 marks produce "Pass" in the student's version?
**Answer:** In an else-if ladder the first true condition wins and the rest are skipped. Since 85 >= 40 is true, the very first branch printed "Pass" and the higher-grade tests were never reached. Range tests must therefore be ordered from the highest range downwards.

**গ) (Application)** Write the correct C code segment for the teacher's grading rule.
**Answer:**
```c
if (marks >= 80)      printf("A+\n");
else if (marks >= 70) printf("A\n");
else if (marks >= 60) printf("A-\n");
else if (marks >= 40) printf("Pass\n");
else                  printf("Fail\n");
```
Traced for 85: first test true → prints `A+`. For 55: tests fail until `marks >= 40` → prints `Pass`. For 30: all fail → prints `Fail`.

**ঘ) (Higher ability)** The teacher now wants the program to process 40 students and also report the class average. Explain which structures you would add and why.
**Answer:** Repetition is needed, so wrap the input and grading code in a `for` loop running 40 times, since the count is known in advance. Inside the loop, accumulate `total = total + marks;`. After the loop, compute `average = total / 40.0;` (decimal divisor to avoid integer truncation) and print it. Optionally, store the marks in an array `int marks[40]` so they can be reprocessed later, for example to find the highest mark. The loop removes repeated code, the accumulator collects the sum, and the array preserves the data — together they turn a one-student program into a class tool.

### Creative Question 3
**Stimulus (উদ্দীপক):** In a college, the ICT teacher stored the marks of 5 students as `int m[5] = {64, 78, 91, 55, 83};` and wrote a function `int highest(int a[], int n)` that returns the largest element. A student called it as `highest(m, 5)` and got 91. Another student tried to print `m[5]` to see "the fifth mark" and got a strange number.

**ক) (Knowledge)** What is the index of the first element of an array in C?
**Answer:** 0.

**খ) (Understanding)** Why did printing `m[5]` give a strange number?
**Answer:** The array has five elements with indices 0 to 4; the fifth mark is `m[4]` = 83. `m[5]` lies outside the reserved memory, so it reads whatever unrelated value happens to be stored there — undefined behaviour that C does not reliably detect.

**গ) (Application)** Write the body of the `highest` function and trace it for the given array.
**Answer:**
```c
int highest(int a[], int n)
{
    int i, big = a[0];
    for (i = 1; i < n; i++)
        if (a[i] > big)
            big = a[i];
    return big;
}
```
Trace: big starts 64; a[1]=78 > 64 → big=78; a[2]=91 > 78 → big=91; a[3]=55 not greater; a[4]=83 not greater. Returns 91, matching the stimulus.

**ঘ) (Higher ability)** "Using a function with an array is better than writing the search code separately for every class." Evaluate this statement.
**Answer:** The statement is sound. Once `highest` is written and tested, it can be called for any class by passing that class's array and its size — `highest(classA, 40)`, `highest(classB, 35)` — without rewriting or re-debugging the search logic. This is modular programming: one correct, reusable part, shorter main program, and a single place to fix if a fault is found. The only care needed is passing the correct size `n`, since the function cannot know the array's length by itself. The benefit of reuse far outweighs that small responsibility.

---

## Sources and Unverified Note

- **Chapter source:** Class Eleven–Twelve Information and Communication Technology (English Version), Chapter Five: Programming Language, as named in the task brief with reported pages 145–189. The page range and the book's internal lesson headings have **not** been verified against a printed copy.
- **Originality:** no text has been copied from the NCTB book or any guide, and the Bangla Version chapter file was not read for this writing. All explanations, C programs (with new names, values and situations), examples, activities and questions are newly written for Megamind Educare. Every program output was traced by hand line by line.
- **Unverified:** exact correspondence with the printed book's lesson order, page numbers and any edition-specific details remains unverified. Status of this file is therefore **qc**, not verified, and it is not published or uploaded to any site.
