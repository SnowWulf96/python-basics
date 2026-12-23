// Original course material. Every lesson has a runnable example and a checked exercise.
import { createAutomationModules } from './automation-lessons.js';
const quiz = (question, options, correct, explanation) => ({ question, options, correct, explanation });
const lesson = (id, title, minutes, intro, paragraphs, analogy, takeaways, gotcha, example, steps, exercise, question) =>
  ({ id, title, minutes, intro, paragraphs, analogy, takeaways, gotcha, example, steps, exercise, quiz: question });
const exercise = (prompt, starter, solution, tests, hints, input = '') => ({ prompt, starter, solution, tests, hints, input });

export const modules = [
  {
    id: 'first-steps', title: 'First steps', tagline: 'Meet Python. Make it say something.', color: '#f8a54a',
    lessons: [
      lesson('hello-python', 'Your first line of Python', 6,
        'A program is a set of instructions. Let’s give Python its first one.',
        ['Python reads your code and carries out its instructions. The built-in <code>print()</code> function displays a value in the output. Put text inside matching quotation marks, then put that text between the parentheses.',
         'Run the example. Then change the message and run it again. The editor contains real Python: you can experiment, make mistakes, and start again. Nothing needs to be installed on your computer.'],
        'Think of print() as asking Python to say something out loud. The quotation marks tell it which words to say.',
        ['print() displays a value.', 'Text inside quotes is called a string.', 'Python runs your instructions from top to bottom.'],
        'Use straight quotes, like "hello" or \'hello\'. Curly quotes copied from a word processor are not Python quotation marks.',
        'print("Hello, Python!")\nprint("I am learning by doing.")\n',
        ['Python reads the first print() call.', 'It displays Hello, Python! on its own line.', 'It reads the second call and displays the next message.'],
        exercise('Print the exact message Hello, Python! on one line.', '# Write your first instruction below.\n',
          'print("Hello, Python!")\n',
          'assert __output__.strip() == "Hello, Python!", "Use print() to display exactly: Hello, Python!"',
          ['Put the message inside matching quotes.', 'Use print("your message") and keep the capital letters and punctuation.']),
        quiz('What does print("Hello") do?', ['Displays Hello', 'Saves a file called Hello', 'Asks you to type Hello'], 0, 'print() displays the value between its parentheses.')),

      lesson('comments', 'Code, comments, and mistakes', 6,
        'Explain your thinking, and learn to read the clues Python gives you.',
        ['A comment starts with <code>#</code>. Python ignores everything after it on that line. Use comments to explain why you made a choice, or leave a note for your future self.',
         'A <code>SyntaxError</code> means Python could not understand the structure of your code. A missing quote or closing parenthesis is a common cause. Read the last line of an error, find the line it mentions, and change one thing at a time.'],
        'Comments are sticky notes on the instructions. They help the person reading them, but they are not instructions themselves.',
        ['# starts a comment outside a string.', 'An error is feedback you can use.', 'Check quotes and parentheses first.'],
        'A # inside quotes is ordinary text. print("# hello") prints the hash symbol too.',
        '# Tell the learner what happens next.\nprint("Small steps count.")  # A comment can go here too.\n',
        ['The first line is a comment, so Python skips it.', 'Python runs print() and displays the message.', 'The comment after the print() call is ignored.'],
        exercise('Fix the missing closing parenthesis so the program prints I can fix this. Keep the comment.',
          '# Fix the broken instruction.\nprint("I can fix this."\n',
          '# Fix the broken instruction.\nprint("I can fix this.")\n',
          'assert __output__.strip() == "I can fix this.", "Print exactly: I can fix this."',
          ['The opening parenthesis needs a matching closing parenthesis.', 'Add ) after the closing quote.']),
        quiz('Which line is a comment?', ['print("hello")', '# Explain the next step', 'name = "hello"'], 1, 'A line beginning with # is a comment. Python does not run it.')),

      lesson('variables', 'Give values a name', 8,
        'Keep information around so your program can use it again.',
        ['An assignment such as <code>name = "Alex"</code> gives a value a name. We call that name a variable. When you use <code>name</code> later, Python looks up the value it currently refers to.',
         'You can assign a new value to the same name. Use clear names such as <code>cups_sold</code> rather than <code>x</code>. Python names are case-sensitive: <code>score</code> and <code>Score</code> are different names.'],
        'A variable is a label attached to a value. Reassigning it moves the label to a new value.',
        ['= assigns a value to a name.', 'Use a variable without quotes to read its value.', 'Names cannot start with a number or contain spaces.'],
        'print("name") prints the word name. print(name) prints the value stored under that name.',
        'name = "Alex"\nscore = 10\nscore = score + 5\nprint(name)\nprint(score)\n',
        ['name refers to the string Alex.', 'score starts at 10, then is reassigned to 10 + 5.', 'The two print() calls display Alex and 15.'],
        exercise('Create a variable called language containing "Python" and a variable called lessons_done containing 3. Print both values.',
          'language = ""\nlessons_done = 0\n\n# Print both variables.\n',
          'language = "Python"\nlessons_done = 3\nprint(language)\nprint(lessons_done)\n',
          'assert language == "Python", "Set language to the string Python."\nassert lessons_done == 3, "Set lessons_done to the number 3."\nassert "Python" in __output__ and "3" in __output__, "Print both variable values."',
          ['Put text inside quotes, but leave the number unquoted.', 'Use print(language) and print(lessons_done).']),
        quiz('After score = 2 and then score = score + 3, what is score?', ['2', '3', '5'], 2, 'Python reads the old value, adds 3, then assigns the result, 5.'))
    ]
  },
  {
    id: 'values', title: 'Working with values', tagline: 'Numbers, text, and a little conversation.', color: '#b9d99b',
    lessons: [
      lesson('numbers', 'Make Python do the maths', 8,
        'Turn a few numbers into a useful answer.',
        ['Whole numbers such as <code>12</code> have type <code>int</code>. Numbers with a decimal point, such as <code>2.5</code>, have type <code>float</code>. Use <code>+</code>, <code>-</code>, <code>*</code>, and <code>/</code> to calculate.',
         'Multiplication and division happen before addition and subtraction. Parentheses make the order explicit. For 17 biscuits in boxes holding 5, <code>17 // 5</code> tells you there are 3 full boxes, while <code>17 % 5</code> tells you 2 biscuits are left. The term floor division means rounding the division result down; the remainder is the amount left according to that rule. <code>3 ** 4</code> multiplies four copies of 3: <code>3 * 3 * 3 * 3</code>, giving 81.'],
        'Python can be a calculator that remembers the ingredients of your calculation.',
        ['3 * 4 is multiplication; 3 ** 4 is a power.', '/ returns a float, even when the answer is whole.', 'Parentheses group a calculation.'],
        'Decimal floats can have tiny rounding differences. Use round() for a simple display; accounting software needs more careful money handling.',
        'price = 3.50\nquantity = 4\ntotal = price * quantity\nprint(total)\nprint(17 // 5)\nprint(17 % 5)\n',
        ['Four items at 3.50 give a total of 14.0.', '17 // 5 gives 3 whole groups.', '17 % 5 gives the remainder, 2.'],
        exercise('A notebook costs £4.50. Buy 3 and apply a £2 discount. Store the final amount in total, then print it.',
          'price = 4.50\nquantity = 3\ndiscount = 2\ntotal = 0  # Replace this calculation.\nprint(total)\n',
          'price = 4.50\nquantity = 3\ndiscount = 2\ntotal = price * quantity - discount\nprint(total)\n',
          'assert abs(total - 11.5) < 0.001, "Multiply price by quantity, then subtract discount."\nassert "11.5" in __output__, "Print the calculated total."',
          ['Calculate the cost of all three notebooks first.', 'Use price * quantity - discount.']),
        quiz('What does 10 % 3 return?', ['3', '1', '3.333'], 1, 'Three fits into ten three times, with a remainder of one.')),

      lesson('strings', 'Make text work for you', 9,
        'Join, tidy, and format the words in your program.',
        ['A string is a sequence of characters. <code>len(text)</code> counts them. Methods such as <code>text.strip()</code>, <code>text.lower()</code>, and <code>text.upper()</code> return new strings with useful changes.',
         'Single and double quotes both make ordinary text: <code>\'Hello, {name}!\'</code> keeps the braces and the word name as written. Put <code>f</code> before the opening quote to make an f-string: with <code>name = "Sam"</code>, <code>f\'Hello, {name}!\'</code> becomes <code>Hello, Sam!</code>. Python evaluates the code inside the braces when it builds that string.',
         'In <code>name.strip()</code>, the value being worked on is before the dot, the method name is after it, and parentheses call that method. <code>name.strip().title()</code> runs strip first and then runs title on its returned string. You can also write <code>"  sam  ".strip()</code>; the value before the dot need not be a variable. These string methods return new strings, so assign the result to keep it.',
         'An index is a numbered position. In <code>"Sam"</code>, index 0 is S, index 1 is a, and index 2 is m. <code>clean_name[0]</code> selects its first character. The number of characters is 3, but the final non-negative index is 2.'],
        'An f-string is a message with spaces reserved for values you will fill in.',
        ['String methods return new strings.', 'f"...{value}..." inserts a value into text.', 'Character indexes start at zero.'],
        'Calling name.strip() does not change name. Assign the result: name = name.strip().',
        'name = "  alex  "\nclean_name = name.strip().title()\nmessage = f"Hello, {clean_name}!"\nprint(message)\nprint(len(clean_name))\nprint(clean_name[0])\n',
        ['strip() removes whitespace at the ends; title() capitalises the name.', 'The f-string inserts Alex into the greeting.', 'Alex has four characters, and character 0 is A.'],
        exercise('Tidy the name with strip() and title(). Store it in clean_name. Make message equal "Hello, Sam!" using that name, then print message.',
          'name = "  sam  "\nclean_name = name\nmessage = ""\nprint(message)\n',
          'name = "  sam  "\nclean_name = name.strip().title()\nmessage = f"Hello, {clean_name}!"\nprint(message)\n',
          'assert clean_name == "Sam", "Remove the outer spaces and capitalise Sam."\nassert message == "Hello, Sam!", "Build the greeting using clean_name."\nassert __output__.strip() == message, "Print message."',
          ['You can chain methods: name.strip().title().', 'Put clean_name inside braces in an f-string.']),
        quiz('What is the first character of "Python" at index 0?', ['P', 'y', 'n'], 0, 'Python sequences start counting positions at zero.')),

      lesson('input', 'Ask a question', 9,
        'Let the person using your program provide a value.',
        ['<code>input("Your name: ")</code> first displays the prompt <code>Your name: </code>, then reads and returns the supplied text. The prompt is displayed by input itself; print is not responsible for it. In this browser, fill in Program input before running. Each line supplies one input call, and Output echoes that line so the prompt, entered value, and later result are easy to distinguish.',
         'Read nested calls from the inside out. In <code>kilometers = float(input("Kilometers: "))</code>, input displays its prompt and reads the text <code>"2.5"</code>; float converts that text into the number <code>2.5</code>; assignment stores it under kilometers. Then <code>meters = kilometers * 1000</code> stores 2500, and <code>print(meters)</code> displays that result on its own line.',
         'input() returns text even when that text looks numeric. Convert it with int() for a whole number or float() for a decimal before doing maths. A fractional distance may produce fractional meters; int() would discard the fractional part towards zero, so do not add that conversion unless the task actually calls for it. Later, we will handle invalid numeric input.'],
        'Input is a reply on a form. Even a reply that looks like a number arrives as text.',
        ['input() returns a string.', 'int("12") converts text to the integer 12.', 'Supply one line per input() call in the box below.'],
        'Adding two strings joins them: "2" + "3" becomes "23". Convert them before adding numbers.',
        'name = input("What is your name? ")\nage = int(input("How old are you? "))\nprint(f"Hi {name}, next year you will be {age + 1}.")\n',
        ['The first input line supplies the name.', 'The second line is converted from text to a whole number.', 'The f-string includes the name and the next age.'],
        exercise('Read a number of kilometers using input(). Convert it to a float. Store kilometers * 1000 in meters and print meters. The supplied input is 2.5.',
          'kilometers = input("Kilometers: ")\nmeters = 0\nprint(meters)\n',
          'kilometers = float(input("Kilometers: "))\nmeters = kilometers * 1000\nprint(meters)\n',
          'assert isinstance(kilometers, (int, float)), "Convert the input to a number."\nassert meters == 2500, "Multiply the supplied 2.5 kilometers by 1000."\nassert "2500" in __output__, "Print meters."',
          ['2.5 needs float(), because it has a decimal part.', 'Wrap input() in float(), then multiply by 1000.'], '2.5'),
        quiz('What type does input() return?', ['Always an integer', 'Always a string', 'It chooses automatically'], 1, 'input() returns text. Your code decides whether to convert it.'))
    ]
  },
  {
    id: 'decisions', title: 'Making decisions', tagline: 'Teach your program to choose.', color: '#a9c7e6',
    lessons: [
      lesson('comparisons', 'True, False, and comparisons', 7,
        'Ask questions that have a yes-or-no answer.',
        ['A Boolean is either <code>True</code> or <code>False</code>. Comparisons produce Booleans: <code>==</code> checks equality, <code>!=</code> checks inequality, and <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, and <code>&lt;=</code> compare sizes.',
         'You can store the result of a comparison in a variable, just like a number or string. Clear names such as <code>is_open</code> or <code>has_ticket</code> make those answers easy to understand.'],
        'A comparison is a small question; its answer is True or False.',
        ['== compares; = assigns.', 'True and False start with capital letters.', '>= means greater than or equal to.'],
        'The string "5" and the integer 5 are different values. "5" == 5 is False.',
        'age = 20\nis_adult = age >= 18\nprint(is_adult)\nprint(age == 21)\nprint("Python" != "python")\n',
        ['20 >= 18 produces True.', '20 == 21 produces False.', 'String comparison is case-sensitive, so the final result is True.'],
        exercise('Set can_ride to whether height is at least 120. Set is_exact_height to whether height equals 120. Print both.',
          'height = 125\ncan_ride = False\nis_exact_height = True\n',
          'height = 125\ncan_ride = height >= 120\nis_exact_height = height == 120\nprint(can_ride)\nprint(is_exact_height)\n',
          'assert can_ride is True, "125 is at least 120."\nassert is_exact_height is False, "125 is not equal to 120."\nassert "True" in __output__ and "False" in __output__, "Print both comparison results."',
          ['Use >= for at least.', 'Use == for exactly equal.']),
        quiz('Which expression checks whether score equals 10?', ['score = 10', 'score == 10', 'score != 10'], 1, 'Two equals signs compare values. One assigns a value.')),

      lesson('if-else', 'Choose with if and else', 10,
        'Run different instructions for different situations.',
        ['An <code>if</code> statement runs its indented block when a condition is True. An optional <code>else</code> block handles the other case. Use <code>elif</code> to add another condition between them.',
         'End each condition line with a colon. Indent the instructions beneath it by four spaces. In an if/elif/else chain, Python runs only the first matching block. The order of your conditions matters.'],
        'Imagine a fork in a path. The condition chooses which route your program follows.',
        ['A colon starts an indented block.', 'elif means “otherwise, if”.', 'Only one branch of an if/elif/else chain runs.'],
        'Indentation is part of Python’s meaning. Keep each block consistently indented, using spaces.',
        'temperature = 16\nif temperature >= 25:\n    print("Take water.")\nelif temperature >= 15:\n    print("A light jacket will do.")\nelse:\n    print("Wrap up warm.")\n',
        ['16 >= 25 is False, so the first block is skipped.', '16 >= 15 is True, so the second block runs.', 'The else block is skipped.'],
        exercise('Use if/elif/else to set label: "hot" for 25 or more, "mild" for 15 to below 25, otherwise "cold". Start with temperature = 18 and print label.',
          'temperature = 18\n# Add your conditions here.\nlabel = ""\nprint(label)\n',
          'temperature = 18\nif temperature >= 25:\n    label = "hot"\nelif temperature >= 15:\n    label = "mild"\nelse:\n    label = "cold"\nprint(label)\n',
          'assert label == "mild", "18 should be labelled mild."\nassert __output__.strip() == "mild", "Print label."\nimport ast\nassert any(isinstance(node, ast.If) for node in ast.walk(ast.parse(__source__))), "Practise using an if statement."',
          ['Check the highest threshold first.', 'Use if temperature >= 25, then elif temperature >= 15, then else.']),
        quiz('How many branches run in one if/elif/else chain?', ['All matching branches', 'The first matching branch only', 'Always the else branch'], 1, 'Once a branch matches, Python skips the rest of that chain.')),

      lesson('logic', 'Combine conditions', 8,
        'Build a rule from more than one question.',
        ['<code>and</code> requires both conditions to be True. <code>or</code> needs at least one. <code>not</code> reverses a Boolean. Use parentheses to make a mixed rule easy to read.',
         'Membership is another useful question. <code>"a" in "cat"</code> is True, and <code>"tea" in ["tea", "coffee"]</code> is True. You can combine membership with other conditions.'],
        '“Ticket AND ID” needs both. “Cash OR card” accepts either.',
        ['and needs both conditions.', 'or needs at least one condition.', 'not reverses True and False.'],
        'Write drink == "tea" or drink == "coffee". The shortcut drink == "tea" or "coffee" does not compare drink twice.',
        'age = 22\nhas_ticket = True\ncan_enter = age >= 18 and has_ticket\nprint(can_enter)\nprint(not has_ticket)\nprint("tea" in ["tea", "coffee"])\n',
        ['Both entry conditions are True, so can_enter is True.', 'not True produces False.', 'tea is a member of the list, so the final result is True.'],
        exercise('Delivery is free when total is at least 30 OR the customer is a member. Set free_delivery using those values, then print it.',
          'total = 18\nis_member = True\nfree_delivery = False\nprint(free_delivery)\n',
          'total = 18\nis_member = True\nfree_delivery = total >= 30 or is_member\nprint(free_delivery)\n',
          'assert free_delivery is True, "A member gets free delivery even below 30."\nimport ast\nassert any(isinstance(node, ast.Or) for node in ast.walk(ast.parse(__source__))), "Combine the conditions with or."\nassert "True" in __output__, "Print free_delivery."',
          ['Only one condition needs to be True.', 'Use total >= 30 or is_member.']),
        quiz('What is True and False?', ['True', 'False', 'An error'], 1, 'and requires both sides to be True.'))
    ]
  },
  {
    id: 'collections', title: 'Keeping things together', tagline: 'Lists, dictionaries, and choosing a container.', color: '#d0b5ed',
    lessons: [
      lesson('lists', 'A list of useful things', 10,
        'Keep several values in order and work with them as a group.',
        ['A list uses square brackets: <code>["tea", "coffee"]</code>. It keeps values in order and lets you change them. Access an item by its index, starting at zero. <code>items[-1]</code> gets the last item.',
         'Use <code>append()</code> to add an item at the end, <code>remove()</code> to remove the first matching value, and <code>len()</code> to count items. A slice such as <code>items[0:2]</code> gets positions 0 and 1; the end position is excluded.'],
        'A list is an ordered shopping list: you can add items, change them, and ask what is in a particular position.',
        ['Lists are ordered and changeable.', 'The first item is at index 0.', 'A slice excludes its end position.'],
        'append() changes the list and returns None. Write items.append("tea"), not items = items.append("tea").',
        'shopping = ["milk", "bread"]\nshopping.append("apples")\nshopping[0] = "oat milk"\nprint(shopping)\nprint(shopping[-1])\nprint(len(shopping))\n',
        ['Start with two items and append apples.', 'Replace the item at position 0.', 'Print the list, its last item, and its length.'],
        exercise('Add "Python" to topics, replace "maths" with "numbers", and store the first two topics in first_two. Print topics.',
          'topics = ["maths", "text"]\n# Update topics and create first_two.\n',
          'topics = ["maths", "text"]\ntopics.append("Python")\ntopics[0] = "numbers"\nfirst_two = topics[:2]\nprint(topics)\n',
          'assert topics == ["numbers", "text", "Python"], "Append Python and replace the first item with numbers."\nassert first_two == ["numbers", "text"], "Slice the first two items."\nassert "Python" in __output__, "Print topics."',
          ['Use topics.append() and topics[0] = ...', 'topics[:2] gets everything before index 2.']),
        quiz('Which expression gets the last list item?', ['items[1]', 'items[-1]', 'items[len(items)]'], 1, 'Index -1 refers to the last item. len(items) is one past the last valid positive index.')),

      lesson('dictionaries', 'Look things up by name', 10,
        'Store related information as keys and values.',
        ['A dictionary maps keys to values: <code>{"name": "Alex", "score": 10}</code>. Read a value with its key, such as <code>person["name"]</code>. Assign to a key to add or change a value.',
         '<code>person.get("city", "Unknown")</code> returns a default if a key is missing. Use <code>key in person</code> to check for a key. A dictionary’s keys are unique: assigning the same key again replaces its value.'],
        'A dictionary is a labelled record. Instead of “item 0”, you ask for the value named “name”.',
        ['Dictionaries store key/value pairs.', 'Use brackets to read or write a key.', 'get() can supply a default for a missing key.'],
        'person["city"] raises KeyError if city is missing. Use get() when a missing key is expected.',
        'person = {"name": "Alex", "score": 10}\nperson["score"] = 15\nperson["city"] = "Leeds"\nprint(person["name"])\nprint(person.get("level", "beginner"))\n',
        ['The score key is updated and the city key is added.', 'Looking up name returns Alex.', 'The missing level key falls back to beginner.'],
        exercise('Increase the stock of tea by 2. Add a coffee key with value 3. Store the missing milk stock in milk_stock using a default of 0. Print stock.',
          'stock = {"tea": 5}\n# Update stock, then create milk_stock.\n',
          'stock = {"tea": 5}\nstock["tea"] += 2\nstock["coffee"] = 3\nmilk_stock = stock.get("milk", 0)\nprint(stock)\n',
          'assert stock == {"tea": 7, "coffee": 3}, "Tea should have stock 7 and coffee 3."\nassert milk_stock == 0, "Use 0 as the default stock for missing milk."\nassert "coffee" in __output__, "Print stock."',
          ['stock["tea"] += 2 increases the current value.', 'Use stock.get("milk", 0) for a safe lookup.']),
        quiz('What does {"tea": 5}.get("coffee", 0) return?', ['5', '0', 'KeyError'], 1, 'The coffee key is missing, so get() returns the supplied default, 0.')),

      lesson('tuples-sets', 'Choose the right collection', 8,
        'Some things should stay fixed. Others should be unique.',
        ['A tuple such as <code>(51.5, -0.1)</code> keeps an ordered group whose items cannot be reassigned. You can unpack it: <code>latitude, longitude = location</code>. A list is usually better when you need to add or change items.',
         'A set stores unique values: <code>{"tea", "coffee", "tea"}</code> has two items. Use <code>set(items)</code> to remove duplicates, and <code>sorted()</code> when you want a predictable list for display. Sets do not have positional indexes.'],
        'Use a tuple for a fixed pair, a list for an ordered collection you change, and a set for a group with no duplicates.',
        ['Tuple items cannot be reassigned.', 'Unpacking assigns each item to a name.', 'Sets remove duplicates and have no positional order.'],
        '{} creates an empty dictionary. Use set() for an empty set.',
        'location = (51.5, -0.1)\nlatitude, longitude = location\nd rinks = ["tea", "coffee", "tea"]\nunique_drinks = set(drinks)\nprint(latitude)\nprint(sorted(unique_drinks))\n'.replace('d rinks', 'drinks'),
        ['Unpack the two coordinates into two variables.', 'Converting drinks to a set removes the repeated tea.', 'sorted() turns the unique values into a predictable ordered list.'],
        exercise('Unpack dimensions into width and height. Convert names to a set called unique_names. Print the sorted unique names.',
          'dimensions = (8, 5)\nnames = ["Sam", "Alex", "Sam"]\n# Unpack the tuple and remove duplicate names.\n',
          'dimensions = (8, 5)\nnames = ["Sam", "Alex", "Sam"]\nwidth, height = dimensions\nunique_names = set(names)\nprint(sorted(unique_names))\n',
          'assert (width, height) == (8, 5), "Unpack dimensions into width and height."\nassert isinstance(unique_names, set) and unique_names == {"Sam", "Alex"}, "Use a set to keep each name once."\nassert "Alex" in __output__ and "Sam" in __output__, "Print the sorted names."',
          ['The number of unpacking names must match the number of tuple items.', 'Use unique_names = set(names), then sorted(unique_names).']),
        quiz('Which collection automatically removes duplicates?', ['A list', 'A tuple', 'A set'], 2, 'A set keeps each distinct value only once.'))
    ]
  },
  {
    id: 'loops', title: 'Doing things again', tagline: 'Repeat work without repeating yourself.', color: '#efb8a1',
    lessons: [
      lesson('for-loops', 'One item at a time', 10,
        'Use a loop to do the same job for each value.',
        ['A <code>for</code> loop visits each item in a sequence. Write <code>for item in items:</code>, then indent the instructions to repeat. On each turn, the loop variable refers to the next value.',
         '<code>range(1, 4)</code> supplies 1, 2, and 3. Like slicing, the end value is excluded. You can build a running total by starting at zero and adding each value with <code>+=</code>.'],
        'A for loop is taking each item off a conveyor belt and performing the same step on it.',
        ['for visits the items in a sequence.', 'range() excludes its end value.', 'Start an accumulator before the loop.'],
        'If you set total = 0 inside the loop, you reset it on every turn. Initialise it before the loop.',
        'prices = [3, 5, 2]\ntotal = 0\nfor price in prices:\n    total += price\n    print(f"Running total: {total}")\nprint(f"Final total: {total}")\n',
        ['total starts at zero.', 'The loop adds 3, then 5, then 2.', 'The final print() is outside the loop and runs once.'],
        exercise('Use a for loop to add all the values in numbers. Store the result in total and print it.',
          'numbers = [4, 7, 2, 9]\ntotal = 0\n# Add each number to total.\nprint(total)\n',
          'numbers = [4, 7, 2, 9]\ntotal = 0\nfor number in numbers:\n    total += number\nprint(total)\n',
          'assert total == 22, "The running total should finish at 22."\nimport ast\nassert any(isinstance(node, ast.For) for node in ast.walk(ast.parse(__source__))), "Practise a for loop for this exercise."\nassert "22" in __output__, "Print total."',
          ['Use for number in numbers:', 'Inside the loop, add number to total using +=.']),
        quiz('Which values does range(1, 4) produce?', ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3'], 0, 'range starts at 1 here and stops before 4.')),

      lesson('while-loops', 'Repeat while something is true', 9,
        'Keep going until your stopping condition is reached.',
        ['A <code>while</code> loop repeats its block as long as its condition is True. Unlike a for loop, it does not need a collection to visit. You must arrange for the condition to eventually become False.',
         '<code>break</code> exits the nearest loop immediately. <code>continue</code> skips the rest of the current turn. Start with simple conditions before adding these. Use Stop if an experiment keeps running.'],
        'A while loop is “keep filling the jug while it is not full”. The amount in the jug must change.',
        ['while checks its condition before each turn.', 'Update something that affects the condition.', 'Stop terminates a running program in this site.'],
        'A forgotten update can make an infinite loop. The browser runner stops long-running programs after 15 seconds.',
        'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1\nprint("Go!")\n',
        ['count starts at 3, so the block runs.', 'Each turn prints count and subtracts one.', 'At zero, the condition is False and the loop ends.'],
        exercise('Use a while loop to add 1, 2, 3, 4, and 5 into total. Increase number each turn. Print total.',
          'number = 1\ntotal = 0\n# Repeat while number is at most 5.\nprint(total)\n',
          'number = 1\ntotal = 0\nwhile number <= 5:\n    total += number\n    number += 1\nprint(total)\n',
          'assert total == 15, "Add the numbers from 1 through 5."\nassert number == 6, "Increase number until it passes 5."\nimport ast\nassert any(isinstance(node, ast.While) for node in ast.walk(ast.parse(__source__))), "Use a while loop."\nassert "15" in __output__, "Print total."',
          ['Use while number <= 5:', 'Add number to total, then increase number by one inside the block.']),
        quiz('What usually prevents a while loop from running forever?', ['Adding more comments', 'Changing a value so its condition becomes False', 'Calling print()'], 1, 'The loop ends when its condition is False, or when your code reaches break.')),

      lesson('comprehensions', 'Build a new list', 9,
        'Transform and filter a collection with a compact pattern.',
        ['A list comprehension creates a new list from an iterable: <code>[number * 2 for number in numbers]</code>. Read it as “the doubled value, for each number in numbers”.',
         'Add an <code>if</code> at the end to keep only matching items: <code>[n for n in numbers if n &gt; 0]</code>. Use an ordinary loop when you need several steps or the comprehension becomes hard to read.'],
        'A comprehension is a small assembly line: choose an item, optionally filter it, then transform it.',
        ['The expression at the front makes each new item.', 'The for part visits the source items.', 'The optional if part filters source items.'],
        'A comprehension creates a new list. It does not change the original list unless you assign the new list back to that name.',
        'numbers = [1, 2, 3, 4, 5]\ndoubled = [n * 2 for n in numbers]\neven_numbers = [n for n in numbers if n % 2 == 0]\nprint(doubled)\nprint(even_numbers)\n',
        ['The first comprehension doubles every number.', 'The second keeps only numbers with remainder zero when divided by two.', 'The original numbers list stays the same.'],
        exercise('Create squares containing the square of each positive value in numbers. Exclude zero and negative values. Print squares.',
          'numbers = [-2, 0, 1, 3, 5]\nsquares = []\nprint(squares)\n',
          'numbers = [-2, 0, 1, 3, 5]\nsquares = [n ** 2 for n in numbers if n > 0]\nprint(squares)\n',
          'assert squares == [1, 9, 25], "Square only the values greater than zero."\nimport ast\nassert any(isinstance(node, ast.ListComp) for node in ast.walk(ast.parse(__source__))), "Try a list comprehension for this exercise."\nassert "25" in __output__, "Print squares."',
          ['Use n ** 2 to square a number.', 'Combine [n ** 2 for n in numbers] with an if n > 0 filter.']),
        quiz('In [n * 2 for n in numbers if n > 0], what does if n > 0 do?', ['Doubles n', 'Keeps only positive source values', 'Changes numbers'], 1, 'The if part filters which source items are included.'))
    ]
  },
  {
    id: 'functions', title: 'Reusable building blocks', tagline: 'Write a function. Use it more than once.', color: '#9cd3c8',
    lessons: [
      lesson('define-functions', 'Give a job a name', 10,
        'Bundle instructions into a function you can call whenever you need them.',
        ['Define a function with <code>def</code>, a name, parentheses, and a colon. The indented block is its body. Defining it does not run the body: call the function by writing its name followed by parentheses.',
         'A parameter is a name in the function definition. An argument is a value supplied in a call. In <code>def greet(name):</code>, name is a parameter; in <code>greet("Sam")</code>, "Sam" is an argument.'],
        'A function is a recipe with a name. Defining the recipe writes it down; calling it actually cooks.',
        ['def creates a function.', 'Parameters receive values from a call.', 'A function body runs when you call it.'],
        'Keep the function body indented. Calls made outside the function should start at the left edge.',
        'def greet(name):\n    print(f"Hello, {name}!")\n\ngreet("Sam")\ngreet("Alex")\n',
        ['Python records the function definition.', 'The first call sets name to Sam and prints a greeting.', 'The second call uses Alex in the same instructions.'],
        exercise('Define a function cheer(name) that prints "You can do it, NAME!" with the supplied name. Call it with "Sam".',
          '# Define cheer(name) here.\n\n# Call it with Sam.\n',
          'def cheer(name):\n    print(f"You can do it, {name}!")\n\ncheer("Sam")\n',
          'assert callable(cheer), "Define a function named cheer."\nassert "You can do it, Sam!" in __output__, "Call cheer with Sam."\nimport io, contextlib\n_capture = io.StringIO()\nwith contextlib.redirect_stdout(_capture):\n    cheer("Alex")\nassert _capture.getvalue().strip() == "You can do it, Alex!", "Use the supplied name so cheer also works for Alex."',
          ['Start with def cheer(name):', 'Indent print(f"You can do it, {name}!") inside the function.']),
        quiz('When does a function body run?', ['When Python sees def', 'When you call the function', 'Only when a file is saved'], 1, 'def defines the function; a call executes its body.')),

      lesson('return-values', 'Send an answer back', 10,
        'Use return to make a result available to the rest of your program.',
        ['<code>return</code> sends a value back to the caller and ends that function call. Store that result in a variable or use it in another expression. This makes functions easy to combine and test.',
         '<code>print()</code> displays something; it does not return the displayed value. A function without an explicit return value returns <code>None</code>. Use return for a calculation, then print the result where it is needed.'],
        'Printing an answer is announcing it. Returning an answer is handing it back so someone can use it.',
        ['return gives a value to the caller.', 'return ends the current function call.', 'A function with no return value returns None.'],
        'Code after a return in the same branch will not run. Keep the function’s job small and clear.',
        'def double(number):\n    return number * 2\n\nresult = double(7)\nprint(result)\nprint(double(3) + 1)\n',
        ['double(7) returns 14, which is stored in result.', 'print(result) displays 14.', 'double(3) returns 6, so the last expression displays 7.'],
        exercise('Define rectangle_area(width, height) to return the product. Store rectangle_area(4, 3) in area and print area.',
          'def rectangle_area(width, height):\n    pass  # Replace this placeholder.\n\narea = rectangle_area(4, 3)\nprint(area)\n',
          'def rectangle_area(width, height):\n    return width * height\n\narea = rectangle_area(4, 3)\nprint(area)\n',
          'assert rectangle_area(4, 3) == 12, "Return width multiplied by height."\nassert rectangle_area(2, 7) == 14, "Use both parameters so other dimensions work too."\nassert area == 12 and "12" in __output__, "Store and print the returned area."',
          ['pass does nothing. Replace it with a return statement.', 'Return width * height rather than printing inside the function.']),
        quiz('What does a function return if it has no return statement?', ['0', 'An empty string', 'None'], 2, 'Without an explicit return value, a Python function returns None.')),

      lesson('defaults-scope', 'Defaults and local names', 9,
        'Make a function pleasant to call and easy to understand.',
        ['A default parameter supplies a value when an argument is omitted: <code>def greet(name="friend"):</code>. Keyword arguments make a call clearer, such as <code>greet(name="Sam")</code>. Required parameters come before default ones.',
         'Names assigned inside a function are normally local to that call. Pass in the values you need and return the result. This avoids surprises from changing values elsewhere in your program.'],
        'Each function call has its own workbench. Local names belong on that workbench.',
        ['Defaults make an argument optional.', 'Keyword arguments label the supplied values.', 'Prefer parameters and return values to changing global state.'],
        'Avoid a mutable default like items=[]. That same list is reused across calls. Use None and make a new list inside instead.',
        'def add_tax(price, rate=0.20):\n    tax = price * rate\n    return round(price + tax, 2)\n\nprint(add_tax(10))\nprint(add_tax(10, rate=0.10))\n',
        ['The first call uses the default tax rate of 0.20.', 'The second call supplies rate by name.', 'tax is local to each call.'],
        exercise('Define greet(name, greeting="Hello") to return "GREETING, NAME!". It should work with the default or a custom greeting. Print greet("Sam").',
          'def greet(name, greeting="Hello"):\n    pass\n\nprint(greet("Sam"))\n',
          'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Sam"))\n',
          'assert greet("Sam") == "Hello, Sam!", "Use Hello as the default greeting."\nassert greet("Alex", greeting="Hi") == "Hi, Alex!", "Use a supplied custom greeting."\nassert "Hello, Sam!" in __output__, "Print the default greeting for Sam."',
          ['Return an f-string using both parameters.', 'Keep greeting="Hello" in the function definition.']),
        quiz('Where is a name assigned inside a function normally available?', ['Everywhere forever', 'Inside that function call', 'Only in comments'], 1, 'An ordinary assignment in a function creates a local name.'))
    ]
  },
  {
    id: 'everyday-python', title: 'Everyday Python', tagline: 'Handle errors, files, and useful tools.', color: '#b5c6a1',
    lessons: [
      lesson('errors', 'Handle an expected error', 10,
        'Give your program a useful response when input goes wrong.',
        ['Some errors happen while valid code is running. Converting <code>"hello"</code> to an integer raises <code>ValueError</code>. Use <code>try</code> around an operation that may fail, and <code>except ValueError:</code> to handle that specific failure.',
         'Catch errors you expect and know how to handle. A broad except can hide a bug. The last line of a traceback names the error and usually gives the most useful starting clue.'],
        'try is a plan, and except is the backup plan for a particular thing that could go wrong.',
        ['ValueError can mean a conversion received unsuitable text.', 'Catch a specific expected exception.', 'Errors such as NameError often point to a bug to fix.'],
        'Do not silence every exception. Unexpected errors should remain visible so you can fix their cause.',
        'text = "not a number"\ntry:\n    number = int(text)\n    print(number * 2)\nexcept ValueError:\n    print("Please enter a whole number.")\n',
        ['int() cannot convert this text and raises ValueError.', 'Python skips the rest of the try block.', 'The matching except block displays a helpful message.'],
        exercise('Define to_int(text) to return int(text), or return 0 if conversion raises ValueError. Print to_int("oops").',
          'def to_int(text):\n    # Try the conversion and handle ValueError.\n    pass\n\nprint(to_int("oops"))\n',
          'def to_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nprint(to_int("oops"))\n',
          'assert to_int("12") == 12, "Convert valid integer text."\nassert to_int("-3") == -3, "Negative integers should work too."\nassert to_int("oops") == 0, "Return 0 for a ValueError."\nassert "0" in __output__, "Print the fallback for oops."',
          ['Place return int(text) inside try.', 'Add except ValueError: and return 0 in its block.']),
        quiz('Which error does int("hello") raise?', ['KeyError', 'ValueError', 'No error'], 1, 'hello is a string, but it cannot be converted to an integer.')),

      lesson('files', 'Read and write a small file', 11,
        'Keep text in a file and read it back.',
        ['Use <code>with open("notes.txt", "w", encoding="utf-8") as file:</code> to open a text file for writing. The with block closes it automatically. Use mode <code>"r"</code> to read, or <code>"a"</code> to append.',
         'These exercises use a temporary browser filesystem. Each run starts in a fresh folder, so the example creates a file before reading it. These files do not appear on your computer and do not persist after a run. Download your code to run it locally later.'],
        'with opens the notebook, lets you use it, and makes sure it is closed when you finish.',
        ['"w" writes and replaces existing contents.', '"r" reads; "a" appends.', 'with closes a file even if the block raises an error.'],
        'On your own computer, opening an existing file in "w" mode overwrites its contents. Practise with a disposable file.',
        'with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("I am learning Python.\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as file:\n    contents = file.read()\n\nprint(contents)\n',
        ['The first with block writes a line to a temporary file.', 'The second block reads its text into contents.', 'print() displays that text.'],
        exercise('Write "Practice makes progress." to notes.txt using with. Read it into contents, then print contents.',
          '# Write the message, then read it back.\n',
          'with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Practice makes progress.")\n\nwith open("notes.txt", "r", encoding="utf-8") as file:\n    contents = file.read()\n\nprint(contents)\n',
          'from pathlib import Path\nassert Path("notes.txt").read_text(encoding="utf-8") == "Practice makes progress.", "Write the exact message to notes.txt."\nassert contents == "Practice makes progress.", "Read the file into contents."\nimport ast\nassert any(isinstance(node, ast.With) for node in ast.walk(ast.parse(__source__))), "Practise a with block."\nassert contents in __output__, "Print the contents."',
          ['Start with with open("notes.txt", "w", encoding="utf-8") as file:', 'Then use a second with block in "r" mode and file.read().']),
        quiz('What does opening an existing file in "w" mode do?', ['Appends to its end', 'Replaces its contents', 'Only reads it'], 1, 'Write mode truncates the old contents. Use append mode to add to the end.')),

      lesson('modules', 'Borrow a useful tool', 10,
        'Use Python’s standard library instead of writing everything yourself.',
        ['A module is a collection of reusable Python code. <code>import math</code> makes the math module available; <code>math.sqrt(81)</code> calls its square-root function. The standard library comes with Python.',
         '<code>json</code> converts between Python values and JSON text. <code>json.dumps()</code> makes a string, and <code>json.loads()</code> reads one. Third-party packages are separate tools installed later; this course needs only the standard library.'],
        'Importing a module brings a labelled toolbox to your workbench.',
        ['import makes a module available by name.', 'Use module.function() to call a tool.', 'json.dumps() writes text; json.loads() reads it.'],
        'JSON text and a Python dictionary are different things. Convert between them before accessing dictionary keys.',
        'import math\nimport json\n\nprint(math.sqrt(81))\nprofile = {"name": "Sam", "learning": True}\ntext = json.dumps(profile)\nprint(text)\nprint(json.loads(text)["name"])\n',
        ['math.sqrt() calculates the square root of 81.', 'json.dumps() turns the dictionary into JSON text.', 'json.loads() turns the text back into a dictionary.'],
        exercise('Import json. Parse source into a dictionary called profile. Add 1 to its score. Serialise it to a JSON string called saved, then print saved.',
          'source = \'{"name": "Sam", "score": 4}\'\n# Import json and update the profile.\n',
          'import json\n\nsource = \'{"name": "Sam", "score": 4}\'\nprofile = json.loads(source)\nprofile["score"] += 1\nsaved = json.dumps(profile)\nprint(saved)\n',
          'import json as _json\nassert profile == {"name": "Sam", "score": 5}, "Parse the profile and increase score to 5."\nassert isinstance(saved, str) and _json.loads(saved) == profile, "Serialise the updated profile to JSON text."\nassert "5" in __output__, "Print the JSON text."',
          ['Use json.loads(source) to get the dictionary.', 'Update profile["score"], then use json.dumps(profile).']),
        quiz('Which function turns a Python dictionary into JSON text?', ['json.loads()', 'json.dumps()', 'math.sqrt()'], 1, 'dumps serialises a Python value to a JSON string.'))
    ]
  },
  {
    id: 'projects', title: 'Make something small', tagline: 'Three projects that bring it together.', color: '#f8a54a',
    lessons: [
      lesson('project-bill', 'Project: split the bill', 15,
        'Put numbers, functions, and validation to work.',
        ['Build <code>split_bill(total, people, tip_percent=10)</code>. Calculate the tip as a percentage of the original bill, add it, divide between the people, and round the result to two decimal places.',
         'A useful function should handle its boundaries. If people is zero or negative, raise <code>ValueError("people must be positive")</code>. Try a normal call, a custom tip, and an invalid group size. This is a learning calculator; real money systems need a precise rounding policy.'],
        'Break the problem into a recipe: validate the group, add the tip, divide, then round.',
        ['Turn the problem into small steps before coding.', 'A default tip makes the common call short.', 'Validate a value before dividing by it.'],
        '10 percent means 10 / 100, not 10. A £60 bill with a 10% tip becomes £66.',
        '# A worked calculation to plan the function.\ntotal = 60\npeople = 3\ntip_percent = 10\nwith_tip = total * (1 + tip_percent / 100)\nprint(round(with_tip / people, 2))\n',
        ['10 / 100 converts the percentage to 0.1.', 'Multiplying by 1.1 adds the tip to the bill.', 'Dividing £66 by 3 gives £22 per person.'],
        exercise('Implement split_bill(total, people, tip_percent=10). Return the rounded amount per person. Raise ValueError when people <= 0. Print split_bill(60, 3).',
          'def split_bill(total, people, tip_percent=10):\n    # Validate, add the tip, divide, and round.\n    pass\n\nprint(split_bill(60, 3))\n',
          'def split_bill(total, people, tip_percent=10):\n    if people <= 0:\n        raise ValueError("people must be positive")\n    with_tip = total * (1 + tip_percent / 100)\n    return round(with_tip / people, 2)\n\nprint(split_bill(60, 3))\n',
          'assert split_bill(60, 3) == 22, "£60 plus 10%, split three ways, is £22 each."\nassert split_bill(100, 4, 20) == 30, "A custom tip must work too."\nassert split_bill(10, 3, 0) == 3.33, "Round the result to two decimal places."\nfor invalid in [0, -2]:\n    try:\n        split_bill(60, invalid)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError("Raise ValueError for a non-positive number of people.")\nassert "22" in __output__, "Print the result for the supplied bill."',
          ['First use if people <= 0: and raise ValueError("people must be positive").', 'Return round(total * (1 + tip_percent / 100) / people, 2).']),
        quiz('Why validate people before dividing?', ['To avoid an invalid group size or division by zero', 'To turn people into text', 'To increase the tip'], 0, 'Validation catches a bad input before the calculation depends on it.')),

      lesson('project-quiz', 'Project: a tiny quiz engine', 15,
        'Combine lists, strings, loops, and a reusable function.',
        ['Build <code>score_quiz(answers, correct_answers)</code>. Compare matching positions, ignore leading or trailing spaces and letter case, and return the count of correct answers. <code>zip()</code> pairs values from two sequences.',
         'Use <code>strip().lower()</code> on both values before comparing them. If the lists have different lengths, zip stops at the shorter list: unanswered questions do not add to the score. Give the function a new answer list to check it is reusable.'],
        'Line up two answer sheets, compare one pair at a time, and keep a tally.',
        ['zip() pairs items from two sequences.', 'Normalise text before comparing user answers.', 'Return a score instead of only printing it.'],
        'Do not hard-code the example answers or score. The same function should handle new answers and an empty list.',
        'answers = [" python ", "7", "NO"]\ncorrect = ["Python", "7", "yes"]\nfor answer, expected in zip(answers, correct):\n    print(answer.strip().lower() == expected.strip().lower())\n',
        ['zip() makes pairs from the matching positions.', 'strip().lower() makes text comparisons forgiving.', 'The first two answers match; the third does not.'],
        exercise('Implement score_quiz(answers, correct_answers). Compare normalised strings and return the number of matches. Print the score for the supplied lists.',
          'def score_quiz(answers, correct_answers):\n    pass\n\nanswers = [" python ", "7", "NO"]\ncorrect = ["Python", "7", "yes"]\nprint(score_quiz(answers, correct))\n',
          'def score_quiz(answers, correct_answers):\n    score = 0\n    for answer, expected in zip(answers, correct_answers):\n        if answer.strip().lower() == expected.strip().lower():\n            score += 1\n    return score\n\nanswers = [" python ", "7", "NO"]\ncorrect = ["Python", "7", "yes"]\nprint(score_quiz(answers, correct))\n',
          'assert score_quiz([" python ", "7", "NO"], ["Python", "7", "yes"]) == 2, "Count matches after stripping spaces and ignoring case."\nassert score_quiz([" YES ", "b"], ["yes", "B"]) == 2, "Normalise both lists."\nassert score_quiz([], ["x"]) == 0, "No answers should give a score of zero."\nassert score_quiz(["no"], ["yes"]) == 0, "A wrong answer should not score."\nassert "2" in __output__, "Print the score for the supplied lists."',
          ['Start score at 0 and loop over zip(answers, correct_answers).', 'If the normalised strings match, add one. Return score after the loop.']),
        quiz('What happens when zip() receives lists of different lengths?', ['It raises ValueError', 'It stops at the shorter list', 'It repeats the last item'], 1, 'By default, zip stops when the shortest input runs out.')),

      lesson('project-expenses', 'Project: where did the money go?', 18,
        'Turn a list of records into a useful summary.',
        ['Each expense is a dictionary with a <code>category</code> and an <code>amount</code>. Build <code>summarise_expenses(expenses)</code> to return a dictionary of totals by category. This is a pattern you will see in reports, logs, and data processing.',
         'Start with an empty dictionary. For each expense, look up the current total with <code>totals.get(category, 0)</code>, add the amount, and store the new total. After this project, try adding your own records or displaying a grand total.'],
        'Sort receipts into labelled envelopes, then add the amounts inside each envelope.',
        ['A list of dictionaries can represent records.', 'get(key, 0) is useful for a running total by category.', 'An empty input should return an empty summary.'],
        'Return the summary after the loop. Returning inside the loop would stop after the first expense.',
        'expenses = [\n    {"category": "food", "amount": 12.50},\n    {"category": "travel", "amount": 4.00},\n    {"category": "food", "amount": 7.50},\n]\ntotals = {}\nfor expense in expenses:\n    category = expense["category"]\n    totals[category] = totals.get(category, 0) + expense["amount"]\nprint(totals)\n',
        ['The first food record creates a food total of 12.50.', 'The travel record creates a separate total of 4.00.', 'The second food record adds to the existing total, reaching 20.00.'],
        exercise('Implement summarise_expenses(expenses) to total amounts by category. Return a dictionary. Print the summary for the supplied expenses.',
          'def summarise_expenses(expenses):\n    pass\n\nexpenses = [\n    {"category": "food", "amount": 12.50},\n    {"category": "travel", "amount": 4.00},\n    {"category": "food", "amount": 7.50},\n]\nprint(summarise_expenses(expenses))\n',
          'def summarise_expenses(expenses):\n    totals = {}\n    for expense in expenses:\n        category = expense["category"]\n        totals[category] = totals.get(category, 0) + expense["amount"]\n    return totals\n\nexpenses = [\n    {"category": "food", "amount": 12.50},\n    {"category": "travel", "amount": 4.00},\n    {"category": "food", "amount": 7.50},\n]\nprint(summarise_expenses(expenses))\n',
          'assert summarise_expenses([{"category":"food","amount":12.5},{"category":"travel","amount":4},{"category":"food","amount":7.5}]) == {"food":20.0,"travel":4}, "Group and add the supplied expense amounts."\nassert summarise_expenses([]) == {}, "An empty list should return an empty dictionary."\nassert summarise_expenses([{"category":"books","amount":3},{"category":"books","amount":2}]) == {"books":5}, "The function should work with other categories too."\nassert "food" in __output__ and "20" in __output__, "Print the example summary."',
          ['Create totals = {} before the loop.', 'Inside the loop, use totals[category] = totals.get(category, 0) + expense["amount"]. Return totals after the loop.']),
        quiz('Where should return totals go?', ['Inside the loop', 'After the loop, inside the function', 'Before creating totals'], 1, 'Return after processing every record so the summary includes all expenses.'))
    ]
  }
];

modules.push(...createAutomationModules(lesson,exercise,quiz));
export const lessons = modules.flatMap((module, moduleIndex) => module.lessons.map((item, indexInModule) => ({
  ...item, moduleId: module.id, moduleTitle: module.title, moduleIndex, indexInModule, color: module.color
})));

export const exampleInput = { input: 'Sam\n25' };
export const adversarialCases = [
  {name:'temperature-boundary', lesson:'if-else', code:lessons.find(l=>l.id==='if-else').exercise.solution.replace('>= 25','> 25')},
  {name:'minimum-height', lesson:'comparisons', code:lessons.find(l=>l.id==='comparisons').exercise.solution.replace('>= 120','> 120')},
  {name:'always-free-delivery', lesson:'logic', code:lessons.find(l=>l.id==='logic').exercise.solution.replace('total >= 30 or is_member','total >= 30 or True')}
];

// Exercise the learner's actual program at boundaries, rather than accepting
// a branch that only happens to work for the one supplied example.
const rerunWith = `
import ast as _ast, io as _io, contextlib as _contextlib
def _rerun_with(**overrides):
    tree = _ast.parse(__source__)
    for name, value in overrides.items():
        for node in tree.body:
            if isinstance(node, _ast.Assign) and any(isinstance(t, _ast.Name) and t.id == name for t in node.targets):
                node.value = _ast.Constant(value=value)
                break
        else:
            raise AssertionError("Keep the initial " + name + " assignment so the check can vary it.")
    namespace = {"__name__": "__main__"}
    with _contextlib.redirect_stdout(_io.StringIO()):
        exec(compile(_ast.fix_missing_locations(tree), "boundary_case.py", "exec"), namespace)
    return namespace
`;
lessons.find(l => l.id === 'if-else').exercise.tests += rerunWith + `
for value, expected in [(14,"cold"),(15,"mild"),(24,"mild"),(25,"hot"),(30,"hot")]:
    assert _rerun_with(temperature=value)["label"] == expected, "Check the temperature boundaries at 15 and 25."
`;
lessons.find(l => l.id === 'logic').exercise.tests += rerunWith + `
for total_value, member, expected in [(29,False,False),(30,False,True),(0,True,True),(40,True,True)]:
    assert _rerun_with(total=total_value,is_member=member)["free_delivery"] is expected, "Either membership or a total of at least 30 qualifies."
`;
lessons.find(l => l.id === 'comparisons').exercise.tests += rerunWith + `
for value in [119,120,121]:
    result = _rerun_with(height=value)
    assert result["can_ride"] is (value >= 120), "Check the minimum-height boundary."
    assert result["is_exact_height"] is (value == 120), "Equality is different from at least."
`;

export const reference = [
  { title: 'Display a value', topic: 'First steps', lesson: 'hello-python', code: 'print("Hello, Python!")', note: 'Text needs matching quotes.' },
  { title: 'Name a value', topic: 'First steps', lesson: 'variables', code: 'name = "Sam"\nscore = 10\nprint(name, score)', note: '= assigns. == compares.' },
  { title: 'Calculate', topic: 'Values', lesson: 'numbers', code: 'print(7 + 3, 7 - 3, 7 * 3, 7 / 3)\nprint(7 // 3, 7 % 3, 7 ** 2)', note: '// floor division; % remainder; ** power.' },
  { title: 'Format text', topic: 'Values', lesson: 'strings', code: 'name = " sam ".strip().title()\nprint(f"Hello, {name}!")', note: 'Methods return new strings.' },
  { title: 'Read input', topic: 'Values', lesson: 'input', code: 'age = int(input("Age: "))\nprint(age + 1)', input: '25', note: 'Supply one line per input() call in Program input.' },
  { title: 'Choose a branch', topic: 'Decisions', lesson: 'if-else', code: 'score = 7\nif score >= 5:\n    print("Passed")\nelse:\n    print("Keep practising")', note: 'Use a colon and four spaces of indentation.' },
  { title: 'Combine rules', topic: 'Decisions', lesson: 'logic', code: 'age = 20\nhas_ticket = True\nprint(age >= 18 and has_ticket)', note: 'and: both; or: either; not: reverse.' },
  { title: 'Use a list', topic: 'Collections', lesson: 'lists', code: 'items = ["tea", "coffee"]\nitems.append("water")\nprint(items[0], items[-1], items[:2])', note: 'Indexes begin at 0; slices exclude the end.' },
  { title: 'Use a dictionary', topic: 'Collections', lesson: 'dictionaries', code: 'stock = {"tea": 5}\nstock["tea"] += 1\nprint(stock.get("coffee", 0))', note: 'Keys name the values; get() handles a missing key.' },
  { title: 'Unique values', topic: 'Collections', lesson: 'tuples-sets', code: 'names = ["Sam", "Alex", "Sam"]\nprint(sorted(set(names)))', note: 'A set has unique members and no positional indexes.' },
  { title: 'Loop through items', topic: 'Loops', lesson: 'for-loops', code: 'for number in range(1, 4):\n    print(number)', note: 'range(1, 4) gives 1, 2, 3.' },
  { title: 'Repeat a condition', topic: 'Loops', lesson: 'while-loops', code: 'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1', note: 'Make sure the condition can become False.' },
  { title: 'Build a list', topic: 'Loops', lesson: 'comprehensions', code: 'numbers = [1, 2, 3, 4]\nprint([n ** 2 for n in numbers if n % 2 == 0])', note: 'Expression, loop, optional filter.' },
  { title: 'Return a result', topic: 'Functions', lesson: 'return-values', code: 'def double(number):\n    return number * 2\n\nprint(double(5))', note: 'return hands a value back; print() displays it.' },
  { title: 'Use a default', topic: 'Functions', lesson: 'defaults-scope', code: 'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Sam", greeting="Hi"))', note: 'A supplied argument overrides the default.' },
  { title: 'Handle a bad value', topic: 'Everyday Python', lesson: 'errors', code: 'try:\n    number = int("oops")\nexcept ValueError:\n    print("Please enter a whole number.")', note: 'Catch the specific error you expect.' },
  { title: 'Read and write text', topic: 'Everyday Python', lesson: 'files', code: 'with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Hello!")\nwith open("notes.txt", encoding="utf-8") as file:\n    print(file.read())', note: 'Here files exist only in a temporary folder for this run.' },
  { title: 'Work with JSON', topic: 'Everyday Python', lesson: 'modules', code: 'import json\ntext = json.dumps({"score": 5})\nprint(json.loads(text)["score"])', note: 'dumps makes JSON text; loads reads it.' }
];
reference.push(...lessons.filter(item=>['file-automation','database-automation','reliable-automation'].includes(item.moduleId)).map(item=>({title:item.title,topic:item.moduleTitle,lesson:item.id,code:item.example,note:item.gotcha})));
