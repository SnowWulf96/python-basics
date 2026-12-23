// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "program-function-and-calling-a-function",
    "title": "Program, function, and calling a function",
    "pattern": "program|function|print\\(",
    "explanation": "A program is a set of instructions. A function is a named operation that performs a job; calling it means asking it to run. Parentheses after its name contain the values you give it, called arguments.",
    "example": "print(\"Hello\") calls print with the text Hello as its argument. The quotes mark text; the parentheses make the call.",
    "reading": "https://docs.python.org/3/library/functions.html#print",
    "lessons": [
      "hello-python"
    ]
  },
  {
    "id": "strings-and-quotation-marks",
    "title": "Strings and quotation marks",
    "pattern": "string|quotation|quotes",
    "explanation": "A string is a value containing text. Single quotes and double quotes do the same job: they mark where that text starts and ends. The marks are part of the code, rather than characters normally included in the value. Empty quotes contain an empty string, with zero characters.",
    "example": "\"Sam\" and 'Sam' contain the same text. '' is empty text. A space inside quotes, ' ', is one character.",
    "reading": "https://docs.python.org/3/tutorial/introduction.html#text",
    "lessons": [
      "hello-python",
      "strings"
    ],
    "code": "print(\"Sam\" == 'Sam')\nprint(len(''))\nprint(len(' '))\n",
    "output": "True\n0\n1\n"
  },
  {
    "id": "variable-assignment-and-value",
    "title": "Variable, assignment, and value",
    "pattern": "variable|assign|reassign",
    "explanation": "A value is a piece of information, such as 3 or \"Sam\". A variable is a name your code uses to refer to a value. Assignment with = gives the name its current value; reassignment gives that same name a new value.",
    "example": "score = 3 stores 3 under the name score. score = score + 2 reads that 3, adds 2, then assigns 5 to score.",
    "reading": "https://docs.python.org/3/tutorial/introduction.html#using-python-as-a-calculator",
    "lessons": [
      "variables"
    ]
  },
  {
    "id": "expression-and-data-type",
    "title": "Expression and data type",
    "pattern": "expression|type|integer|float|decimal",
    "explanation": "An expression is code that produces a value, such as 2 + 3. A type tells Python what kind of value it has: int is a whole number, float is a number represented with floating-point arithmetic, and str is text. Looking like a number does not make text a number.",
    "example": "2 + 3 produces 5. \"2\" + \"3\" joins text to produce \"23\". int(\"2\") converts that text into a whole number.",
    "reading": "https://docs.python.org/3/library/functions.html#int",
    "lessons": [
      "numbers",
      "input"
    ],
    "code": "print(2 + 3)\nprint(\"2\" + \"3\")\nprint(int(\"2\") + int(\"3\"))\n",
    "output": "5\n23\n5\n"
  },
  {
    "id": "division-and-floor-division-and",
    "title": "Division and floor division: / and //",
    "pattern": "floor division|division|//",
    "explanation": "Division asks how many times one quantity fits into another. With 17 biscuits and boxes holding 5, 17 / 5 is 3.4. Floor division uses // to round the division result down to the nearest whole-number value. For positive quantities, this tells you how many completely full boxes you can make.",
    "example": "17 // 5 is 3: you can fill three boxes. Floor means down towards negative infinity, not simply deleting digits: -17 // 5 is -4. An operand such as 17.0 can make the result a float, 3.0.",
    "reading": "https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations",
    "lessons": [
      "numbers"
    ],
    "code": "print(17 / 5)\nprint(17 // 5)\nprint(-17 // 5)\nprint(17.0 // 5)\n",
    "output": "3.4\n3\n-4\n3.0\n"
  },
  {
    "id": "remainder-the-operator",
    "title": "Remainder: the % operator",
    "pattern": "remainder|modulo|%",
    "explanation": "The remainder is what is left after removing the full groups. Three boxes of 5 use 15 of the 17 biscuits, leaving 2. Python writes this as 17 % 5. In this expression % means remainder; it does not mean percentage.",
    "example": "17 = (3 × 5) + 2. A remainder of zero means the number divides exactly: 10 % 2 is 0. With negative numbers Python follows a signed remainder rule: -17 % 5 is 3, because -17 = (-4 × 5) + 3.",
    "reading": "https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations",
    "lessons": [
      "numbers"
    ],
    "code": "print(17 % 5)\nprint(10 % 2)\nprint(-17 % 5)\nprint((-17 // 5) * 5 + (-17 % 5))\n",
    "output": "2\n0\n3\n-17\n"
  },
  {
    "id": "powers-and-calculation-order",
    "title": "Powers and calculation order",
    "pattern": "power|\\*\\*|parentheses|multiplication",
    "explanation": "For a positive whole-number exponent, raising a number to a power means multiplying that number by itself that many times. In Python ** calculates a power and * multiplies two values. Parentheses group a calculation so that grouped part is evaluated first.",
    "example": "3 ** 4 means 3 × 3 × 3 × 3, which is 81. 3 * 4 is 12. 2 + 3 * 4 is 14, while (2 + 3) * 4 is 20.",
    "reading": "https://docs.python.org/3/reference/expressions.html#the-power-operator",
    "lessons": [
      "numbers"
    ],
    "code": "print(3 ** 4)\nprint(3 * 4)\nprint(2 + 3 * 4)\nprint((2 + 3) * 4)\n",
    "output": "81\n12\n14\n20\n"
  },
  {
    "id": "f-strings-versus-ordinary-strings",
    "title": "f-strings versus ordinary strings",
    "pattern": "f-string|f\"|f'|format|personalised",
    "explanation": "An f-string is a formatted string: put f immediately before its opening quote, and Python evaluates expressions inside braces {} and inserts their values into the text. Without f, the braces and names are ordinary characters. Both versions create strings; the f changes how the string is built.",
    "example": "If name is \"Sam\", 'Hello, {name}!' contains the literal words {name}, but f'Hello, {name}!' contains Hello, Sam! You can use single or double quotes with either version.",
    "reading": "https://docs.python.org/3/tutorial/inputoutput.html#formatted-string-literals",
    "lessons": [
      "strings"
    ],
    "code": "name = \"Sam\"\nprint('Hello, {name}!')\nprint(f'Hello, {name}!')\nprint(f\"Next score: {2 + 3}\")\nprint(f\"Braces: {{name}}\")\n",
    "output": "Hello, {name}!\nHello, Sam!\nNext score: 5\nBraces: {name}\n"
  },
  {
    "id": "formatting-a-number-with-2f",
    "title": "Formatting a number with :.2f",
    "pattern": "\\.2f|formatting|decimal places",
    "explanation": "An f-string can include instructions for displaying a value after a colon. In {total:.2f}, the .2 asks for two digits after the decimal point, and f selects fixed-point number formatting. This produces text for display and does not change the original stored number.",
    "example": "If total is 3.5, f\"£{total:.2f}\" displays £3.50. The f before the quote starts the f-string; the f after .2 is a separate formatting instruction.",
    "reading": "https://docs.python.org/3/library/string.html#format-specification-mini-language",
    "lessons": [
      "strings",
      "project-bill"
    ],
    "code": "total = 3.5\nprint(f\"£{total:.2f}\")\nprint(total)\n",
    "output": "£3.50\n3.5\n"
  },
  {
    "id": "characters-indexes-and-counting-from-zero",
    "title": "Characters, indexes, and counting from zero",
    "pattern": "index|indexes|indices|character|\\[0\\]",
    "explanation": "A character is one unit of text, such as P or a space. An index is a numbered position in an ordered collection. Python starts at 0: in \"Python\", P is at 0, y at 1, t at 2, h at 3, o at 4, and n at 5. Square brackets ask for the character or item at a position.",
    "example": "word[0] gets the first character, word[1] the second, and word[-1] the last. len(word) counts six characters, but the last non-negative index is 5. Asking for word[6] raises IndexError.",
    "reading": "https://docs.python.org/3/tutorial/introduction.html#text",
    "lessons": [
      "lists",
      "indexes-slices"
    ],
    "code": "word = \"Python\"\nprint(word[0])\nprint(word[1])\nprint(word[-1])\nprint(len(word))\ntry:\n    print(word[6])\nexcept IndexError:\n    print(\"There is no character at index 6\")\n",
    "output": "P\ny\nn\n6\nThere is no character at index 6\n"
  },
  {
    "id": "calling-a-method-value-method-arguments",
    "title": "Calling a method: value.method(arguments)",
    "pattern": "method|strip|lower|upper|title\\(|dot notation",
    "explanation": "A method is an operation provided by a particular kind of value. In name.strip(), name is the value being worked on, the dot selects its strip method, and () calls that method. Any arguments go inside those parentheses. The value goes before the dot, but it need not be a variable: a quoted string or an expression can provide it too.",
    "example": "name.strip() removes whitespace at the ends of the text. \"  Sam  \".strip() works directly on quoted text. A standalone function such as len(name) instead receives the value inside its parentheses. Writing name.strip without () gets the method itself, rather than calling it.",
    "reading": "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists",
    "lessons": [
      "strings",
      "string-methods"
    ],
    "code": "name = \"  sam  \"\nprint(name.strip())\nprint(\"  Sam  \".strip())\nprint(len(name))\nprint(name.replace(\"sam\", \"Jo\").strip())\n",
    "output": "sam\nSam\n7\nJo\n"
  },
  {
    "id": "chaining-methods-means-using-the-returned-value",
    "title": "Chaining methods means using the returned value",
    "pattern": "chain|strip\\(\\)\\.title",
    "explanation": "In a method chain, the next dot operates on the result of the previous call. In name.strip().title(), strip first returns \"sam\", then title is called on that returned string to produce \"Sam\". Both calls need parentheses. String methods return new strings, so assign the final result if you want to keep it.",
    "example": "name.strip().title() is equivalent here to tidy = name.strip(), followed by clean_name = tidy.title(). Order matters, and a later method must be supported by the value the previous call returned.",
    "reading": "https://docs.python.org/3/library/stdtypes.html#string-methods",
    "lessons": [
      "strings",
      "string-methods"
    ],
    "code": "name = \"  sam  \"\ntidy = name.strip()\nclean_name = tidy.title()\nprint(tidy)\nprint(clean_name)\nprint(name.strip().title())\nprint(name == \"  sam  \")\n",
    "output": "sam\nSam\nSam\nTrue\n"
  },
  {
    "id": "changing-a-list-does-not-always-return-the-list",
    "title": "Changing a list does not always return the list",
    "pattern": "append|mutable|in.place|chain",
    "explanation": "Some methods change their object in place instead of returning a new one. list.append adds an item to the existing list and returns None, Python’s value for no result. The next call in a chain would therefore operate on None, not on the list, so do not assume every method can be chained.",
    "example": "Use names.append(\"Jo\"), then print(names) on another line. names.append(\"Jo\").append(\"Alex\") fails because the first append returned None.",
    "reading": "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists",
    "lessons": [
      "lists"
    ],
    "code": "names = [\"Sam\"]\nresult = names.append(\"Jo\")\nprint(names)\nprint(result)\n",
    "output": "['Sam', 'Jo']\nNone\n"
  },
  {
    "id": "comments-and-syntax-errors",
    "title": "Comments and syntax errors",
    "pattern": "comment|SyntaxError|syntax",
    "explanation": "A comment is a note for the human reader, introduced by # outside quoted text. Syntax is the set of rules for writing instructions Python can understand. A SyntaxError means that structure is invalid, before the affected program can run.",
    "example": "print(\"# hello\") contains a hash inside text, so it prints the hash. A missing closing quote or parenthesis can cause SyntaxError.",
    "reading": "https://docs.python.org/3/tutorial/errors.html#syntax-errors",
    "lessons": [
      "comments"
    ]
  },
  {
    "id": "input-prompts-and-reading-nested-calls-from-the-inside-out",
    "title": "Input prompts and reading nested calls from the inside out",
    "pattern": "input|prompt|nested",
    "explanation": "input(\"Kilometers: \") displays the prompt Kilometers: and then returns the entered text. In float(input(...)), the input call happens first and its returned text is passed into float. The assignment then saves the converted number. A later print(meters) prints the converted distance, not the earlier prompt.",
    "example": "The Output area echoes the supplied 2.5 after its prompt. The next line is the calculated 2500.0 meters. float keeps a decimal number; int would discard a fractional part if one existed.",
    "reading": "https://docs.python.org/3/library/functions.html#input",
    "lessons": [
      "input"
    ],
    "code": "kilometers = float(input(\"Kilometers: \"))\nmeters = kilometers * 1000\nprint(meters)\n",
    "input": "2.5",
    "output": "Kilometers: 2.5\n2500.0\n"
  },
  {
    "id": "booleans-comparisons-and-conditions",
    "title": "Booleans, comparisons, and conditions",
    "pattern": "boolean|compar|condition|True|False",
    "explanation": "A Boolean is a value with two possibilities, True or False. A comparison asks a question and returns one of those values. A condition is the expression that decides whether a branch or loop runs. = assigns a value, while == asks whether two values are equal.",
    "example": "height >= 120 asks whether height is at least 120. If height is 125, the answer is True; height == 120 is False.",
    "reading": "https://docs.python.org/3/library/stdtypes.html#comparisons",
    "lessons": [
      "comparisons",
      "if-else"
    ]
  },
  {
    "id": "indentation-blocks-and-branches",
    "title": "Indentation, blocks, and branches",
    "pattern": "indent|block|branch|elif",
    "explanation": "Indentation means spaces at the start of a line. Python uses it to show which instructions belong together in a block. A branch is one possible path through your program; if, elif, and else choose a path based on conditions. Use four spaces for each extra level inside a block.",
    "example": "A print indented under if runs only when that condition is true. A print back at the left edge runs after the whole if statement.",
    "reading": "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
    "lessons": [
      "if-else"
    ]
  },
  {
    "id": "and-or-not-and-truthiness",
    "title": "and, or, not, and truthiness",
    "pattern": "\\band\\b|\\bor\\b|truthy|truthiness|\\bnot\\b",
    "explanation": "and requires both conditions to be true; or requires at least one; not reverses a truth value. Python can also treat values as true or false in a condition, called truthiness: empty text and zero are false, but non-empty text such as \"false\" is true.",
    "example": "True and False is False; True or False is True. bool(\"false\") is True because the string contains characters. For an actual Boolean flag, test whether it is True.",
    "reading": "https://docs.python.org/3/library/stdtypes.html#truth-value-testing",
    "lessons": [
      "logic",
      "json-automation"
    ],
    "code": "print(True and False)\nprint(True or False)\nprint(not True)\nprint(bool(\"false\"))\n",
    "output": "False\nTrue\nFalse\nTrue\n"
  },
  {
    "id": "lists-items-and-mutability",
    "title": "Lists, items, and mutability",
    "pattern": "list|append|mutable|item",
    "explanation": "A list keeps several values in order. Each value in it is an item, and square brackets can select one by its index. Lists are mutable, meaning you can change their contents after creating them, for example by adding an item with append.",
    "example": "colours = [\"red\", \"blue\"] has two items. colours[0] is \"red\"; colours.append(\"green\") adds a third item.",
    "reading": "https://docs.python.org/3/tutorial/introduction.html#lists",
    "lessons": [
      "lists"
    ]
  },
  {
    "id": "slicing-and-the-excluded-stop-position",
    "title": "Slicing and the excluded stop position",
    "pattern": "slic|start:stop",
    "explanation": "A slice selects a section of a string or list. In values[start:stop], the start position is included and the stop position is excluded. Leaving out start means start at the beginning; leaving out stop means continue to the end. A slice is different from selecting a single index.",
    "example": "\"Python\"[1:4] selects indexes 1, 2, and 3, so it is \"yth\". \"Python\"[:2] is \"Py\". \"Python\"[2:] is \"thon\".",
    "reading": "https://docs.python.org/3/tutorial/introduction.html#text",
    "lessons": [
      "lists",
      "indexes-slices"
    ],
    "code": "word = \"Python\"\nprint(word[1:4])\nprint(word[:2])\nprint(word[2:])\n",
    "output": "yth\nPy\nthon\n"
  },
  {
    "id": "dictionaries-keys-and-values",
    "title": "Dictionaries, keys, and values",
    "pattern": "dictionary|dictionaries|key|mapping",
    "explanation": "A dictionary stores pairs: a key is the label you look up, and its value is the associated information. A list uses a numbered position; a dictionary uses the key you chose. Reading an absent key with square brackets raises KeyError; get can supply a default instead.",
    "example": "person = {\"name\": \"Sam\", \"age\": 25}. person[\"name\"] returns \"Sam\"; person.get(\"city\", \"unknown\") returns \"unknown\".",
    "reading": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
    "lessons": [
      "dictionaries",
      "project-expenses"
    ]
  },
  {
    "id": "tuples-sets-and-unique-values",
    "title": "Tuples, sets, and unique values",
    "pattern": "tuple|\\bset\\b|unique|immutable|unpack",
    "explanation": "A tuple is an ordered collection whose slots cannot be replaced after creation. A set keeps distinct values and does not provide numbered positions. Unpacking assigns the items of an ordered collection to separate names. A tuple may still contain a mutable value such as a list.",
    "example": "x, y = (2, 5) sets x to 2 and y to 5. A set built from [\"red\", \"red\", \"blue\"] contains only two distinct colours; its display order is not a promise.",
    "reading": "https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences",
    "lessons": [
      "tuples-sets"
    ]
  },
  {
    "id": "loops-iteration-and-range",
    "title": "Loops, iteration, and range",
    "pattern": "loop|iterat|\\brange\\b|repeat",
    "explanation": "A loop repeats a block of instructions. One trip through that block is an iteration. A for loop takes each value from an iterable, meaning something that can supply values one at a time. range(3) supplies 0, 1, and 2: its stop value is excluded.",
    "example": "for count in range(3) runs three times, with count taking 0, then 1, then 2. It does not include 3.",
    "reading": "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
    "lessons": [
      "for-loops"
    ]
  },
  {
    "id": "while-loops-and-updating-a-counter",
    "title": "while loops and updating a counter",
    "pattern": "while|counter|\\+=|infinite",
    "explanation": "A while loop checks its condition before each repetition. A counter is a number you update to track progress. count += 1 is a short way to write count = count + 1. If nothing can make the condition false, the loop may run forever.",
    "example": "Starting at count = 0, while count < 3 with count += 1 in its block stops after three repetitions. Stop in the browser terminates a runaway program.",
    "reading": "https://docs.python.org/3/reference/compound_stmts.html#the-while-statement",
    "lessons": [
      "while-loops"
    ]
  },
  {
    "id": "list-comprehensions-and-filtering",
    "title": "List comprehensions and filtering",
    "pattern": "comprehension|filter",
    "explanation": "A list comprehension builds a new list by applying an expression to each value. An optional if keeps only values that meet a condition; this is filtering. Read it as what to produce, where the values come from, then which ones to keep.",
    "example": "[n * 2 for n in [1, 2, 3] if n > 1] keeps 2 and 3, then doubles them, producing [4, 6].",
    "reading": "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions",
    "lessons": [
      "comprehensions"
    ]
  },
  {
    "id": "parameters-arguments-and-function-definitions",
    "title": "Parameters, arguments, and function definitions",
    "pattern": "parameter|argument|\\bdef\\b|define a function",
    "explanation": "A function definition, written with def, gives reusable instructions a name. A parameter is a name inside that definition for an input. An argument is the actual value supplied when the function is called. Defining a function does not run its body.",
    "example": "In def greet(name):, name is a parameter. In greet(\"Sam\"), \"Sam\" is an argument. The argument becomes the value of name for that call.",
    "reading": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    "lessons": [
      "define-functions"
    ]
  },
  {
    "id": "return-print-and-none",
    "title": "return, print, and None",
    "pattern": "return|None",
    "explanation": "return sends a result back to the code that called a function and ends that call. print only displays something. A caller cannot reuse displayed output as the function’s returned value. A function that reaches the end without a return value returns None, Python’s value for no result.",
    "example": "A function can return 5 without displaying anything. answer = total(2, 3) saves that result; print(answer) displays it in a separate step.",
    "reading": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    "lessons": [
      "return-values"
    ]
  },
  {
    "id": "defaults-scope-and-local-names",
    "title": "Defaults, scope, and local names",
    "pattern": "default|scope|local",
    "explanation": "A default is a value used when the caller leaves out an optional argument. Scope means where a name can be looked up. A name assigned inside a function is normally local to that call, so it is not automatically available outside the function.",
    "example": "def greet(name=\"friend\") uses \"friend\" when called as greet(). If a function creates subtotal, another function does not automatically have a name subtotal.",
    "reading": "https://docs.python.org/3/tutorial/controlflow.html#default-argument-values",
    "lessons": [
      "defaults-scope"
    ]
  },
  {
    "id": "exceptions-try-except-and-finally",
    "title": "Exceptions, try, except, and finally",
    "pattern": "exception|try|except|finally|ValueError|raise",
    "explanation": "An exception signals that an operation failed. try marks work that might fail; an except block handles a named kind of failure. raise deliberately signals an exception. finally runs cleanup when leaving the try statement, whether it succeeded or failed.",
    "example": "int(\"bad\") raises ValueError. Catching ValueError can let you explain invalid input; it does not justify hiding unrelated programming errors.",
    "reading": "https://docs.python.org/3/tutorial/errors.html",
    "lessons": [
      "errors",
      "logging-errors-automation"
    ]
  },
  {
    "id": "paths-file-modes-and-context-managers",
    "title": "Paths, file modes, and context managers",
    "pattern": "path|file|encoding|context manager|UTF-8",
    "explanation": "A path is the address of a file or folder. A file mode says how to open it: r reads an existing file, w writes and replaces existing contents, and a appends. An encoding maps text to stored bytes; UTF-8 is a common choice. A with statement uses a context manager to enter and clean up a resource.",
    "example": "with open(\"note.txt\", \"w\", encoding=\"utf-8\") as file: opens a text file for writing and closes it when the block ends. This site uses temporary practice storage.",
    "reading": "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files",
    "lessons": [
      "files",
      "pathlib-batch-files"
    ]
  },
  {
    "id": "modules-imports-and-the-standard-library",
    "title": "Modules, imports, and the standard library",
    "pattern": "module|import|library",
    "explanation": "A module is a unit of Python code you can import to reuse its definitions. The standard library is the collection supplied with Python. Importing math makes its functions available through names such as math.sqrt; it does not mean every optional third-party package is installed.",
    "example": "import math loads the module; math.sqrt(9) calls its square-root function and produces 3.0.",
    "reading": "https://docs.python.org/3/tutorial/modules.html",
    "lessons": [
      "modules"
    ]
  },
  {
    "id": "zip-enumerate-and-records",
    "title": "zip, enumerate, and records",
    "pattern": "\\bzip\\b|enumerate|record",
    "explanation": "zip pairs corresponding items from inputs and normally stops at the shortest input. enumerate supplies a count alongside each item; its starting count defaults to 0 but can be chosen. A record is a group of fields describing one thing, often represented here by a dictionary.",
    "example": "zip([\"Sam\", \"Jo\"], [3, 5]) pairs Sam with 3 and Jo with 5. enumerate([\"a\", \"b\"], 1) counts them as 1 and 2.",
    "reading": "https://docs.python.org/3/library/functions.html#zip",
    "lessons": [
      "project-quiz",
      "logging-errors-automation"
    ]
  },
  {
    "id": "csv-delimiters-and-quoted-fields",
    "title": "CSV, delimiters, and quoted fields",
    "pattern": "CSV|delimiter|quoted field",
    "explanation": "CSV means comma-separated values: text arranged as rows and fields. A delimiter separates fields, but a delimiter inside a properly quoted field is part of the data. Use Python’s csv reader rather than splitting each line at every comma.",
    "example": "The row \"New York, NY\",12 has two fields, not three. csv.DictReader uses the header row as the keys for each row’s dictionary.",
    "reading": "https://docs.python.org/3/library/csv.html",
    "lessons": [
      "csv-automation"
    ]
  },
  {
    "id": "json-parsing-and-serialising",
    "title": "JSON, parsing, and serialising",
    "pattern": "JSON|parsing|parse|serialis|json.loads",
    "explanation": "JSON is a text format for objects, arrays, strings, numbers, Booleans, and null. Parsing turns JSON text into Python values; serialising turns values back into text. JSON true/false become Python True/False, while a quoted \"false\" remains text.",
    "example": "json.loads('{\"active\": false}') makes a dictionary containing the Boolean False. json.dumps({\"active\": False}) produces JSON text.",
    "reading": "https://docs.python.org/3/library/json.html",
    "lessons": [
      "json-automation"
    ]
  },
  {
    "id": "database-connections-cursors-and-query-results",
    "title": "Database connections, cursors, and query results",
    "pattern": "database|cursor|connection|query",
    "explanation": "A database stores organised data. A connection is your program’s active session with it; a query asks it for a result. A cursor lets you execute statements and read returned rows. Rows here are tuples, so row[0] selects their first returned field.",
    "example": "SELECT name FROM products returns a result with one field per row. fetchall() collects those rows into a list; closing the connection ends the session.",
    "reading": "https://docs.python.org/3/library/sqlite3.html#tutorial",
    "lessons": [
      "sqlite-connections"
    ]
  },
  {
    "id": "bound-sql-parameters-and-placeholders",
    "title": "Bound SQL parameters and placeholders",
    "pattern": "bound|placeholder|parameterised|binding",
    "explanation": "A placeholder marks where a data value belongs in SQL. Binding supplies that value separately, so it cannot rewrite the query’s instructions. This differs from an f-string, which constructs the SQL text itself. A one-item tuple needs a comma: (name,).",
    "example": "db.execute(\"SELECT name FROM users WHERE name=?\", (name,)) binds name as data. Do not put quotation marks around the ? placeholder.",
    "reading": "https://docs.python.org/3/library/sqlite3.html#how-to-use-placeholders-to-bind-values-in-sql-queries",
    "lessons": [
      "sql-parameters"
    ]
  },
  {
    "id": "transactions-commit-rollback-and-atomic",
    "title": "Transactions, commit, rollback, and atomic",
    "pattern": "transaction|atomic|commit|rollback|roll back",
    "explanation": "A transaction groups related database changes into one unit. Commit accepts its changes; rollback undoes its uncommitted changes. Atomic means all the changes in that unit succeed together or are undone together, so a half-completed business action is not left behind.",
    "example": "Reducing stock and recording why must be one unit. If recording fails, rollback should restore the stock. A transaction context does not automatically close its connection.",
    "reading": "https://docs.python.org/3/library/sqlite3.html#how-to-use-the-connection-context-manager",
    "lessons": [
      "python-transactions"
    ]
  },
  {
    "id": "command-line-options-flags-and-dry-runs",
    "title": "Command-line options, flags, and dry runs",
    "pattern": "argparse|command-line|flag|dry.run|environment variable",
    "explanation": "A command-line option supplies a named setting when you run a script. A flag is often an option that turns a behaviour on, such as --apply. A dry run reports what would happen without performing the change; your code must actually avoid those effects. Environment variables are settings inherited by a process.",
    "example": "--limit 5 supplies a value; --apply enables changes. Omitting --apply can keep the default as a dry run. Environment variables are not automatically a secure place to store secrets.",
    "reading": "https://docs.python.org/3/library/argparse.html",
    "lessons": [
      "script-configuration"
    ]
  },
  {
    "id": "logging-severity-and-diagnostics",
    "title": "Logging, severity, and diagnostics",
    "pattern": "logging|logger|diagnostic|severity",
    "explanation": "Diagnostics describe what happened so you can investigate it. Logging records diagnostic events with severity levels such as INFO, WARNING, and ERROR. A handler decides where a log goes. Useful context identifies the failed step or row without copying passwords or sensitive contents.",
    "example": "Rejected row 7: invalid integer points to the problem. A message saying only failed gives little help, while logging the entire private record can leak data.",
    "reading": "https://docs.python.org/3/howto/logging.html",
    "lessons": [
      "logging-errors-automation"
    ]
  }
];
