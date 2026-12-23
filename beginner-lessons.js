export function addBiteSizeLessons(modules,lesson,exercise,quiz){
 const values=modules.find(module=>module.id==='values');
 const methods=lesson('string-methods','Call methods and use their results',10,
  'Read value.method(arguments), then use the value the method returns.',
  ['A method is an operation provided by a value. In <code>text.strip()</code>, text goes before the dot, strip is the method name, and parentheses call it. Arguments, when needed, go inside the parentheses. A literal works too: <code>"  Sam  ".strip()</code>.',
   'String methods return new strings. <code>text.strip().lower()</code> first removes surrounding whitespace, then lowercases the returned text. Save the result to keep it. This does not change the original string; not every type of method returns a value that can be chained.'],
  'Read the chain as a small conveyor belt: tidy the text, pass the result to the next operation, then keep the final result.',
  ['The value is before the dot; parentheses call the method.','Each chained call works on the previous result.','Save a returned string if you need it again.'],
  'text.strip without () gets the method rather than calling it. List methods such as append may return None, so chaining is not universally valid.',
  'text = "  hELLo  "\ntidy = text.strip().lower()\nprint(tidy)\nprint(text == "  hELLo  ")\n',
  ['strip() produces hELLo without surrounding spaces.','lower() produces hello from that returned string.','tidy keeps hello; the original text remains unchanged.'],
  exercise('Use strip() followed by lower() on text. Store the returned string in tidy and print it.',
   'text = "  hELLo  "\ntidy = text\nprint(tidy)\n',
   'text = "  hELLo  "\ntidy = text.strip().lower()\nprint(tidy)\n',
   'assert tidy == "hello", "Remove the surrounding spaces and lowercase the letters."\nassert text == "  hELLo  ", "Keep the original string unchanged."\nassert __output__.strip() == "hello", "Print the returned tidy value."\nimport ast\n_calls = [node.func.attr for node in ast.walk(ast.parse(__source__)) if isinstance(node,ast.Call) and isinstance(node.func,ast.Attribute)]\nassert "strip" in _calls and "lower" in _calls, "Call both methods, rather than hard-coding the result."',
   ['Start with text.strip().','Call lower() on that returned value: text.strip().lower().']),
  quiz('What does the second method in text.strip().lower() receive?', ['The string returned by strip()','The original text regardless of strip()','The name of the variable'],0,'A chain passes the previous call’s returned value to the next method.'));
 const indexes=lesson('indexes-slices','Select characters with indexes and slices',10,
  'Use positions to select one character or a section of text.',
  ['An index is a numbered position, starting at 0. In <code>"Python"</code>, P is at 0, y at 1, and n at 5. <code>word[0]</code> gets the first character; <code>word[-1]</code> gets the last. The length is 6, so index 6 is outside this string.',
   'A slice selects several positions. <code>word[1:4]</code> includes 1, 2, and 3, but excludes the stop position 4, giving yth. Omitting the start begins at the start of the string; omitting the stop continues to its end.'],
  'Index numbers label the seats; len() counts how many seats there are. A slice chooses a run of seats up to, but not including, its stop label.',
  ['Positions start at zero.','A negative index counts from the end.','A slice excludes its stop position.'],
  'Selecting a missing single index raises IndexError. A slice can safely stop beyond the end; it is a different operation.',
  'word = "Python"\nprint(word[0])\nprint(word[-1])\nprint(word[1:4])\nprint(len(word))\n',
  ['Index 0 selects P.','Index -1 selects n.','The slice selects y, t, and h; len counts all six characters.'],
  exercise('Use indexes and a slice to store P in first, n in last, and yth in middle. Print all three.',
   'word = "Python"\nfirst = ""\nlast = ""\nmiddle = ""\n',
   'word = "Python"\nfirst = word[0]\nlast = word[-1]\nmiddle = word[1:4]\nprint(first)\nprint(last)\nprint(middle)\n',
   'assert first == "P", "The first character is at index 0."\nassert last == "n", "Use the last character."\nassert middle == "yth", "Include positions 1,2,3; exclude stop 4."\nassert __output__.splitlines() == ["P","n","yth"], "Print the three selected values in order."\nimport ast\nassert sum(isinstance(node,ast.Subscript) for node in ast.walk(ast.parse(__source__))) >= 3, "Select the values with indexes and a slice."',
   ['The first index is 0; the last can be -1.','word[1:4] selects the three middle characters requested.']),
  quiz('Which positions are included in word[1:4]?', ['1, 2, and 3','1, 2, 3, and 4','0, 1, 2, and 3'],0,'The start is included and the stop is excluded.'));
 const stringsIndex=values.lessons.findIndex(item=>item.id==='strings');
 values.lessons.splice(stringsIndex,0,methods);
 const inputIndex=values.lessons.findIndex(item=>item.id==='input');
 values.lessons.splice(inputIndex,0,indexes);
}
