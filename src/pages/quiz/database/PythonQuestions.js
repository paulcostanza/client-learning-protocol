export default [
    {
        id: 1,
        type: 'radio',
        category: 'python',
        subcategory: 'basics',
        title: 'Dynamic types',
        question: "When a program is dynamically typed it means that once a variable is assigned a type, it cannot change",
        options: [
            'true',
            'false',
        ],
        random: false,
        answer: 'false'
    },
    {
        id: 2,
        type: 'radio',
        category: 'python',
        subcategory: 'basics',
        title: 'Statically typed',
        question: "In a statically typed language, assigning a value of the wrong type to a variable would cause (a(n)) _____.",
        options: [
            'type error',
            'syntax error',
            'logic error',
            'overflow error',
            'no error',
        ],
        random: true,
        answer: 'type error'
    },
    {
        id: 3,
        type: 'radio',
        category: 'python',
        subcategory: 'functions',
        title: 'Where do I start?',
        question: "What is the conventional name for the entry point function",
        options: [
            '\`main()\`',
            '\`start()\`',
            '\`play()\`',
            '\`init()\`'
        ],
        random: true,
        answer: '\`main()\`',
        optionsAreCode: 'python'
    },
    {
        id: 4,
        type: 'radio',
        category: 'python',
        subcategory: 'functions',
        title: 'What gets returned',
        question: "If a function does not explicitly return a value, it returns \`None\` by default",
        options: [
            'true',
            'false'
        ],
        random: false,
        answer: 'true'
    },
    {
        id: 5,
        type: 'radio',
        category: 'python',
        subcategory: 'lists',
        title: 'Last in line',
        question: "The _____ method is used to remove the last item from a list and can return it to a variable if assigned",
        options: [
            '\`pop()\`',
            '\`push()\`',
            '\`remove()\`',
            '\`delete()\`'
        ],
        random: true,
        answer: '\`pop()\`'
    },
    {
        id: 6,
        type: 'radio',
        category: 'python',
        subcategory: 'functions',
        title: 'Assume nothing',
        question: `Assume the function \`func_that_doesnt_exist\` is a function that does not exist:

~~~python
print("starting")
func_that_doesnt_exist("uh oh")
print("finished")
~~~

What will happen when the code runs?`,
        options: [
            'A stack trace due to an undefined function prints',
            '\`starting\` prints, then a stack trace due to an undefined function prints',
            '\`starting\` prints, then a stack trace due to an undefined function prints, then \`finished\` prints',
        ],
        random: false,
        answer: '\`starting\` prints, then a stack trace due to an undefined function prints'
    },
    {
        id: 7,
        type: 'radio',
        category: 'python',
        subcategory: 'functions',
        title: 'Why return?',
        question: 'What is the purpose of the `return` statement in a function?',
        options: [
            'to display a message to the user',
            'to exit the program',
            'to get a value or result',
            'to comment out code'
        ],
        random: true,
        answer: 'to get a value or result',
        description: 'The `return` statement is used to send a value or result back to the caller of the function, which allows the function to produce an output that can be used elsewhere in the program.'
    },
    {
        id: 8,
        type: 'radio',
        category: 'python',
        subcategory: 'math-101',
        title: 'Let the bodies hit...',
        question: 'What is the purpose of using floor division over regular division?',
        options: [
            'to get a more precise result',
            'to always round down to the nearest integer',
            'to handle decimal values more accurately',
            'to speed up computational performance'
        ],
        random: true,
        answer: 'to always round down to the nearest integer',
        description: `The purpose of using floor division \`//\` over regular division \`/\` is to snag the quotient without any fractional part. It gets *truncated* (rounded down) to the nearest whole number. 

This is useful in situations where you specifically want to discard the fractional part and just need to get the integer result.`
    },
    {
        id: 9,
        type: 'checkbox',
        category: 'python',
        subcategory: 'basics',
        title: 'Valid variable names',
        question: 'Which of the following is/are (a) valid variable name(s)?',
        options: [
            '123variable',
            'my-variable',
            '_variable_name',
            'variable123',
            'variable name'
        ],
        random: true,
        answer: ['_variable_name', 'variable123'],
        description: 'Variable names in programming typically consist of letters, numbers, and underscores. They must start with a letter or underscore and should not contain spaces or special characters (such as a hyphen).'
    },
    {
        id: 10,
        type: 'radio',
        category: 'python',
        subcategory: 'control-flow',
        title: 'And',
        question: 'In a logical \`and\` operation, if the first condition is \`False\`, is the second condition checked?',
        options: [
            'yes, the second condition is always checked',
            'no, the second condition is never checked',
            'it depends on the programming language'
        ],
        random: false,
        answer: 'no, the second condition is never checked',
        description: `If the first condition is \`False\`, there is no need to check the second condition because the overall result will always be \`False\`. The short-circuit behavior means that if any condition in a logical \`and\` operation is \`False\`, the entire expression is considered \`False\`, and further condition checks are skipped. 

This behavior holds true in many programming languages for efficiency and to avoid unnecessary evaluations.`
    },
    {
        id: 11,
        type: 'input',
        category: 'python',
        subcategory: 'built-in-functions',
        title: 'Zip I',
        question: `What does this print?
~~~python
a = [1, 2, 3]
b = [4, 5, 6]

print(list(zip(a, b)))
~~~`,
        options: [""],
        random: false,
        answer: "\\[\\s*\\(\\s*1\\s*,\\s*4\\s*\\)\\s*,\\s*\\(\\s*2\\s*,\\s*5\\s*\\)\\s*,\\s*\\(\\s*3\\s*,\\s*6\\s*\\)\\s*\\]",
        description: `Answer: \`[(1,4), (2,5), (3,6)]\`

\`zip(a, b)\` pairs elements by index, it does *not* combine lists. So zip does this:

~~~console
(1, 4)
(2, 5)
(3, 6)
~~~

And then \`list(...)\` turns everything inside of it into elements in a list.`
    },
    {
        id: 12,
        type: 'input',
        category: 'python',
        subcategory: 'built-in-functions',
        title: 'Zip II',
        question: `What does this print?
~~~python
a = [1, 2, 3]
b = [4, 5]

print(list(zip(a, b)))
~~~`,
        options: [""],
        random: false,
        answer: "\\[\\s*\\(\\s*1\\s*,\\s*4\\s*\\)\\s*,\\s*\\(\\s*2\\s*,\\s*5\\s*\\)\\s*\\]",
        description: `Answer: \`[(1, 4), (2, 5)]\`

\`zip(a, b)\` stops at the shortest iterable. The \`3\` gets ignored because list \`b\` has no matching index.`
    },
    {
        id: 13,
        type: 'input',
        category: 'python',
        subcategory: 'built-in-functions',
        title: 'Zip III',
        question: `What does this print?
~~~python
matrix = [
    [1, 2],
    [3, 4],
    [5, 6]
]

print(list(zip(*matrix)))
~~~`,
        options: [""],
        random: false,
        answer: "\\[\\s*\\(\\s*1\\s*,\\s*3\\s*,\\s*5\\s*\\)\\s*,\\s*\\(\\s*2\\s*,\\s*4\\s*,\\s*6\\s*\\)\\s*\\]",
        description: `Answer: \`[(1, 3, 5), (2, 4, 6)]\`

After starting with the \`matrix\`, we unpack with \`zip(*matrix)\` which becomes \`zip([1, 2], [3, 4], [5, 6])\`. Finally, we zip the pairs by index.`
    },
    {
        id: 14,
        type: 'input',
        category: 'python',
        subcategory: 'built-in-functions',
        title: 'Zip IV',
        question: `What does this print?
~~~python
matrix = [
    [1, 2],
    [3, 4]
]

print(list(zip(matrix)))
~~~`,
        options: [""],
        random: false,
        answer: "\\[\\s*\\(\\s*\\[\\s*1\\s*,\\s*2\\s*\\]\\s*,\\s*\\)\\s*,\\s*\\(\\s*\\[\\s*3\\s*,\\s*4\\s*\\]\\s*,\\s*\\)\\s*\\]",
        description: `Answer: \`[([1, 2], ), ([3, 4], )]\`

\`zip(matrix)\` means: \`zip([[1, 2], [3, 4]])\`

Zip will group elements into a tuple when you have *one* list like so:
~~~console
([1, 2], )
([3, 4], )
~~~

- \`zip(matrix)\`: one iterable -> wraps each element in a tuple. *Treat each row as a single item.*
- \`zip(*matrix)\`: multiple iterables -> combine by index. *Spread rows out and align columns.*
`
    },
    {
        id: 15,
        type: 'radio',
        category: 'python',
        subcategory: 'built-in-functions',
        title: 'Zip V',
        question: `What does this print?
~~~python
a = [1, 2, 3]

print(list(zip(*a)))
~~~`,
        options: [
            '\`[(1), (2), (3)]\`',
            '\`[(1, 2, 3)]\`',
            '\`TypeError\`'
        ],
        random: true,
        answer: '\`TypeError\`',
        description: `Answer: \`TypeError: 'int' object is not iterable\`
        
\`zip(*a)\` becomes \`zip(1, 2, 3)\`. However, our zip function *requires* an iterable such as a list, string, dict, whatever. And integers are not iterable. Ever try using an integer but forget the \`range\` function in a for loop? 

You can only use \`*\` if the elements inside are iterable.`
    },
    {
        id: 16,
        type: 'input',
        category: 'python',
        subcategory: 'tuples',
        title: 'Felix',
        question: `Create a tuple with a single string value of \`Felix\` and assign it to the variable \`cat\``,
        options: [""],
        random: false,
        answer: "cat\\s*=\\s*\\(\\s*(['\"])Felix\\1\\s*,\\s*\\)",
        description: `Answer: \`cat = ("Felix", )\`

Creating single-item tuples is a special case. You *must* include a comma so Python knows we are assigning a tuple rather than just throwing in parentheses. In this case without the comma, Python thinks we are assigning a string.`
    },
    {
        id: 17,
        type: 'input',
        category: 'python',
        subcategory: 'lists',
        title: 'Get that idx',
        question: `Fill in the one liner to return the index of the first occurrence of the target number in the list:
        
~~~python
def find_idx(nums, target):
    # what goes here?
~~~
`,
        options: [""],
        random: false,
        answer: "return\\s+nums\\.index\\(\\s*target\\s*\\)",
        description: `Answer: \`return nums.index(target)\`

\`index(find_me)\` searches for the first occurence of \`find_me\` and returns the element's index.`
    },
    {
        id: 18,
        type: 'input',
        category: 'python',
        subcategory: 'dictionaries',
        title: 'Simple dict',
        question: `Create a simple dictionary, mapping \`name\` to \`age\`. Don't forget to return it!
~~~python
def create_dict(name, age):
    # what goes here?
~~~`,
        options: [""],
        random: false,
        answer: "return\\s*\\{\\s*name\\s*:\\s*age\\s*\\}",
        description: `Answer: \`return {name: age}\``
    },
    {
        id: 19,
        type: 'input',
        category: 'python',
        subcategory: 'dictionaries',
        title: 'Print the dict',
        question: `How would you print the dictionary itself? Do not return anything.
~~~python
baseball = { 
  "bats": 3
  "baseballs": 10, 
  "gloves": 12
}
~~~`,
        options: [""],
        random: false,
        answer: "print\\(\\s*baseball\\s*\\)",
        description: `Answer: \`print(baseball)\``
    },
    {
        id: 20,
        type: 'input',
        category: 'python',
        subcategory: 'dictionaries',
        title: 'Print the value',
        question: `How would you print the value of \`bats\`? Do not return anything.
~~~python
baseball = { 
  "bats": 3
  "baseballs": 10, 
  "gloves": 12
}
~~~`,
        options: [""],
        random: false,
        answer: "print\\(\\s*baseball\\[\\s*['\"]bats['\"]\\s*\\]\\s*\\)",
        description: `Answer: \`print(baseball["bats"])\``
    },
    {
        id: 21,
        type: 'input',
        category: 'python',
        subcategory: 'dictionaries',
        title: 'Can I get a helmet?',
        question: `How would you print \`True\` or \`False\`, depending on whether the key \`"helmets"\` is in the dictionary? Do not return anything.
~~~python
baseball = { 
  "bats": 3
  "baseballs": 10, 
  "gloves": 12
}
~~~`,
        options: [""],
        random: false,
        answer: "print\\(\\s*['\"]helmets['\"]\\s+in\\s+baseball\\s*\\)",
        description: `Answer: \`print("helmets" in baseball)\`
        
Doing something like \`print(baseball["helmets"])\` just checks the value of \`"helmets"\`, and does not return \`True\` or \`False\`. In this instance, printing it like this would produce a \`KeyError\` since that value is missing.`
    },
    // I would love to make this kind of input a number input in the future
    {
        id: 22,
        type: 'input',
        category: 'python',
        subcategory: 'ram-101',
        title: 'How many bits?',
        question: `A byte is made up of how many bits?`,
        options: [""],
        random: false,
        answer: "8",
        description: `Answer: \`8\``
    },
    {
        id: 23,
        type: 'input',
        category: 'python',
        subcategory: 'ram-101',
        title: 'How much int?',
        question: `How much space does an integer typically take up in RAM (in bytes)?`,
        options: [""],
        random: false,
        answer: "4",
        description: `Answer: \`4\` bytes`
    },
    {
        id: 24,
        type: 'input',
        category: 'python',
        subcategory: 'ram-101',
        title: 'How much char?',
        question: `How much space does an ASCII character in a string take up in RAM (in bytes)?`,
        options: [""],
        random: false,
        answer: "1",
        description: `Answer: \`1\` byte`
    },
    {
        id: 25,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'x in list',
        question: 'What is the average-case time complexity of \`x\` in \`my_list\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(n)\`',
        description: `Python searches the list from beginning to end until it finds \`x\` or reaches the end. The complexity of this is \`O(n)\`.`
    },
    {
        id: 26,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'x in set',
        question: 'What is the average-case time complexity of \`x\` in \`my_set\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(1)\`',
        description: `Sets use hash tables, allowing direct lookup by the element's hash value. Python will compute the hash of \`x\` and use it to jump directly to the correct location.`
    },
    {
        id: 27,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Pop that list',
        question: 'What is the average-case time complexity of \`my_list.pop()\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(1)\`',
        description: `Removing the last element does not require any shifting of any other elements, so it runs in \`O(1)\` time.`
    },
    {
        id: 28,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Pop that list again',
        question: 'What is the average-case time complexity of \`my_list.pop(3)\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(n)\`',
        description: `Removing an element from the middle of a list requires shifting all later elements one position to the left, making the operation \`O(n)\`.`
    },
    {
        id: 29,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Find that k',
        question: 'What is the average-case time complexity of \`my_dict[k]\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(1)\`',
        description: `Dictionaries use hash tables, allowing python to locate a key directly instead of searching every entry. This gives it an average lookup time of \`O(1)\`.`
    },
    {
        id: 30,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Add that x',
        question: 'What is the average-case time complexity of \`my_list.append(x)\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(1)\`',
        description: `Appending usually places the new element at the end of the list. Occasionally, python must resize the underlying array. Regardless, this gives it an average time of \`O(1)\`.`
    },
    {
        id: 31,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Remove that x',
        question: 'What is the average-case time complexity of \`my_list.remove(x)\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(n)\`',
        description: `We need to search for \`x\`, and then shift everything over one position to the left. Both steps together still result for an average of \`O(n)\`.`
    },
    {
        id: 32,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Length of list',
        question: 'What is the average-case time complexity of \`len(my_list)\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(1)\`',
        description: `This is a tricky one! We *do not* need to traverse the list to count how many elements. Python stores the current length of a list internally, making this \`O(1)\`.`
    },
    {
        id: 33,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Time for sort',
        question: 'What is the average-case time complexity of \`my_list.sort()\`?',
        options: [
            '\`O(1)\`',
            '\`O(n)\`',
            '\`O(n^2)\`',
            '\`O(log n)\`',
            '\`O(n log n)\`'
        ],
        random: true,
        answer: '\`O(n log n)\`',
        description: `Tim sort for the win.`
    },
    {
        id: 34,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Trust me bro',
        question: 'Dictionary lookups are always \`O(1)\` even in the worst-case.',
        options: [
            'true',
            'false'
        ],
        random: false,
        answer: 'false',
        description: `Hash collisions can force multiple keys into the same bucket, degrading lookup to \`O(n)\` in the worst case.`
    },
    {
        id: 35,
        type: 'radio',
        category: 'python',
        subcategory: 'complexity',
        title: 'Fastest in the west',
        question: 'Which python data structure is best when you need the fastest average membership tests?',
        options: [
            'list',
            'tuple',
            'set',
            'string'
        ],
        random: true,
        answer: 'set',
        description: ``
    },
    {
        id: 36,
        type: 'radio',
        category: 'python',
        subcategory: 'mutable-default-arguments',
        title: 'Default',
        question: `What does python do with this function's default argument value?
        
~~~python
def add_item(item, bag=[]):
    bag.append(item)
    return bag
~~~`,
        options: [
            'python creates a new \`bag\` list every time \`add_item()\` is called',
            'python evaluates \`bag=[]\` once when the function is defined',
            'python creates a copy of \`bag\` before each function call'
        ],
        random: true,
        answer: 'python evaluates \`bag=[]\` once when the function is defined',
        description: ``
    },
    {
        id: 37,
        type: 'radio',
        category: 'python',
        subcategory: 'two-pointers-and-sliding-window',
        title: 'Point where?',
        question: `You are solving Two Sum on a sorted array...
        
~~~
left = 2
right = 17
sum = 19
target = 15
~~~

What should you do?`,
        options: [
            'move the left pointer right',
            'move the right pointer left',
            'move both pointers',
            'not enough info to solve'
        ],
        random: true,
        answer: 'move the right pointer left',
        description: `Moving the right pointer left will decrease the sum, eliminating pairs that are not able to add to target.`
    },
    {
        id: 38,
        type: 'radio',
        category: 'python',
        subcategory: 'two-pointers-and-sliding-window',
        title: 'Invariant',
        question: `Which statement best describes an invariant?`,
        options: [
            'a variable that never changes',
            'a condition that remains true throughout the loop',
            'the final answer after the algorithm returns a value',
            'a value stored in memory'
        ],
        random: true,
        answer: 'a condition that remains true throughout the loop',
        description: ``
    },
    {
        id: 39,
        type: 'radio',
        category: 'python',
        subcategory: 'two-pointers-and-sliding-window',
        title: 'No point',
        question: `Which of these problems is least likely to be solvable with the classic opposite-end two-pointer technique?`,
        options: [
            'finding two numbers in a sorted array that sum to a target',
            'finding the maximum water container in an array',
            'finding the pair of numbers closest to a target in a sorted array',
            'finding two numbers that sum to a target in an unsorted array'
        ],
        random: true,
        answer: 'finding two numbers that sum to a target in an unsorted array',
        description: `Sum to a target, maximum water, and closest to a target in a sorted array are all classic two-pointer problems. They all contain the properties...
- of monotonicity
- if the sum is too small, move left
- if too large, move right
- keeping track of the closest answer you have seen so far

Finding two numbers that sum to a target in an *unsorted array* does not work because without sorting, there is no elimination proof!`
    },
    {
        id: 40,
        type: 'radio',
        category: 'python',
        subcategory: 'two-pointers-and-sliding-window',
        title: 'Prooving impossible',
        question: `Suppose your current pointers are...
        
~~~
left = 4
right = 13
target = 20
~~~~

The current sum is 17 in your sorted array, which is too small. Which pairs are you proving impossible when you move the left pointer?`,
        options: [
            'every pair containing \`13\`',
            'every pair containing \`4\`',
            'every pair between the two pointers',
            'only the pair \`(4, 13)\`, because two-pointers needs to check every pair'
        ],
        random: true,
        answer: 'every pair containing \`4\`',
        description: `When we move the left pointer we eliminate every pair that includes \`4\`. \`13\` is already the largest remaining value. So if \`4 + 13\` is too small, then \`4 + n, n-1, n-2...\` must *also* be too small.`
    },
    {
        id: 41,
        type: 'radio',
        category: 'python',
        subcategory: 'functions',
        title: 'Args vs Params',
        question: `_____ are the inputs specified by the function definition`,
        options: [
            'arguments',
            'parameters',
        ],
        random: true,
        answer: 'parameters',
        description: ``
    },
    {
        id: 42,
        type: 'radio',
        category: 'python',
        subcategory: 'errors-and-exceptions',
        title: 'No exceptions',
        question: `If no exceptions are raised in the try block...`,
        options: [
            'the program crashes',
            'the except block will not execute',
            'the except block executes with a \`None\` exception',
            'a \`No Exception\` is raised',
        ],
        random: true,
        answer: 'the except block will not execute',
        description: ``
    },
    {
        id: 43,
        type: 'radio',
        category: 'python',
        subcategory: 'errors-and-exceptions',
        title: 'No catch',
        question: `If an exception is raised and no \`try/block\` catches it...`,
        options: [
            'the program crashes and python prints a traceback',
            'the exception is automatically caught and handled',
        ],
        random: true,
        answer: 'the program crashes and python prints a traceback',
        description: ``
    },
    {
        id: 44,
        type: 'radio',
        category: 'python',
        subcategory: 'errors-and-exceptions',
        title: 'Except trigger',
        question: `Which keyword triggers an exception in python?`,
        options: [
            '\`throw\`',
            '\`raise\`',
            '\`exception\`',
            '\`error\`',
        ],
        random: true,
        answer: '\`raise\`',
        description: ``
    },
    {
        id: 45,
        type: 'radio',
        category: 'python',
        subcategory: 'errors-and-exceptions',
        title: 'Error Printing I',
        question: `What happends in the following code:
        
~~~python
try: 
    raise Exception("zero division")
except ZeroDivisionError as e:
    print("zero")
~~~`,
        options: [
            'the program will crash',
            'it will print \`zero\`',
            'it will print \`zero division\`',
        ],
        random: true,
        answer: 'the program will crash',
        description: `The program will crash with an uncaught exception. The \`raise\` line *does not* run the exception like a function call. It immediately abandons the rest of the \`try\` block and trys to find an \`except\` clause that matches the \`Exception\` type (which is the most general).
        
Since \`Exception\` does not match \`ZeroDivisionError\`, python keeps looking outside the \`try/except\`, only to find nothing. This leads to the program crashing.`
    }, {
        id: 46,
        type: 'radio',
        category: 'python',
        subcategory: 'errors-and-exceptions',
        title: 'Error Printing II',
        question: `What happends in the following code:
        
~~~python
try:
    raise Exception("zero division")
except ZeroDivisionError as e:
    print("zero")
except Exception as e:
    print("other")
~~~`,
        options: [
            'the program will crash',
            'it will print \`zero\`',
            'it will print \`other\`',
            'it will print \`zero\`, and then pritns \`other\` on a new line',
        ],
        random: true,
        answer: 'it will print \`other\`',
        description: ``
    },
    {
        id: 47,
        type: 'input',
        category: 'python',
        subcategory: 'recursion',
        title: 'f recursion I',
        question: `Take a look at the following code:
~~~python
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)
print(f(4))
~~~
What does this print?`,
        options: [""],
        random: false,
        answer: "10",
        description: `Answer: \`10\`
        
- \`f(4)\` = \`return 4 + f(3)\`
- \`f(3)\` = \`return 3 + f(2)\`
- \`f(2)\` = \`return 2 + f(1)\`
- \`f(1)\` = \`return 1 + f(0)\`
- \`f(0)\` = \`return 0 # our base case!\`

Now we go back up...

- \`f(0)\` = \`return 0\`
- \`f(1)\` = \`return 1 + 0\`
- \`f(2)\` = \`return 2 + 1\`
- \`f(3)\` = \`return 3 + 3\`
- \`f(4)\` = \`return 4 + 6\` = \`10\``
    },
    {
        id: 48,
        type: 'input',
        category: 'python',
        subcategory: 'recursion',
        title: 'f recursion II',
        question: `Take a look at the following code:
~~~python
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)
print(f(4))
~~~
How many total calls to \`f\` happen for \`f(4)\` (including the first call)?`,
        options: [""],
        random: false,
        answer: "5",
        description: `Answer: \`5\`
        
- \`f(4)\` = \`return 4 + f(3)\`
- \`f(3)\` = \`return 3 + f(2)\`
- \`f(2)\` = \`return 2 + f(1)\`
- \`f(1)\` = \`return 1 + f(0)\`
- \`f(0)\` = \`return 0 # our base case!\`

Don't forget about \`f(0)\`. It is what hits the base case, so it does get called!`
    },
    {
        id: 49,
        type: 'radio',
        category: 'python',
        subcategory: 'breadth-first-search',
        title: '',
        question: `When performing BFS on a binary tree, why do we store the queue length at the beginning of each iteration?
        
~~~python
while queue:
    level_size = len(queue)

    for _ in range(level_size):
        node = queue.popleft()

        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
~~~`,
        options: [
            'to ensure we only process the nodes at a current level',
            'to prevent nodes from being added to the queue',
            'to reduce the time complexity of BFS',
            'to ensure the queue is always empty at the end of each level',
            'to reduce the space complexity of BFS'
        ],
        random: true,
        answer: 'to ensure we only process the nodes at a current level',
        description: `\`level_size = len(queue)\` captures how many nodes are currently in the queue at the start of the level.
        
The \`for\` loop processes exactly that many nodes, even as their children are added to the queue. This prevents nodes from the next level from being processed prematurely.`
    },
    {
        id: 50,
        type: 'checkbox',
        category: 'python',
        subcategory: 'booleans',
        title: 'That\'s so falsy',
        question: 'Which value is a falsy condition?',
        options: [
            '\`True\`',
            '\`None\`',
            '\`0\`',
            '\`"0"\`',
            '\`""\`',
        ],
        random: true,
        answer: ['\`0\`', '\`None\`', '\`""\`'],
        description: 'You didn\'t fall for \`"0"\`, did ya? That is a string!'
    },
    {
        id: 51,
        type: 'checkbox',
        category: 'python',
        subcategory: 'control-flow',
        title: 'Concert time',
        question: 'When does \`if age >= 18 and has_ticket:\` run its block?',
        options: [
            '\`age\` is \`19\`',
            '\`age\` is \`18\`',
            '\`age\` is \`17\`',
            '\`has_ticket\` is \`False\`',
            '\`has_ticket\` is \`True\`',
            '\`age\` is \`19\` and \`has_ticket\` is \`True\`',
            '\`age\` is \`18\` and \`has_ticket\` is \`False\`',
            '\`age\` is \`22\` and \`has_ticket\` is \`True\`',
        ],
        random: true,
        answer: ['\`age\` is \`19\` and \`has_ticket\` is \`True\`', '\`age\` is \`22\` and \`has_ticket\` is \`True\`',],
        description: 'Using the \`and\` logical statement means that *both* conditions are required!'
    },
    {
        id: 52,
        type: 'radio',
        category: 'python',
        subcategory: 'loops',
        title: 'How to range',
        question: `Which range prints 1, 2, 3, 4, 5 each on its own line?`,
        options: [
            '\`for n in range(5): print(n)\`',
            '\`for n in range(1, 6): print(n)\`',
            '\`for n in range(6): print(n)\`',
            '\`for n in range(1, 5): print(n)\`',
        ],
        random: true,
        answer: '\`for n in range(1, 6): print(n)\`',
        description: `\`range(1, 6)\` starts at 1 and stops before hitting 6.`
    },
    {
        id: 53,
        type: 'radio',
        category: 'python',
        subcategory: 'scope',
        title: 'Scope I',
        question: `What gets printed to the console?
        
~~~python
title = "Home"

def show_title():
    title = "About"
    print(title)

show_title()
print(title)
~~~`,
        options: [
            '\`About\`  \n\`Home\`',
            '\`Home\`  \n\`About\`',
            '\`About\`  \n\`About\`',
            '\`Home\`  \n\`Home\`',
            '\`Home\`',
            '\`About\`',
        ],
        random: true,
        answer: '\`About\`  \n\`Home\`',
        description: `We hit \`show_title()\` first. Inside of it, \`title\` is set to \`About\`, so \`About\` prints first. We exit the function to \`print(title)\`, at which \`title\` is set to \`Home\`. `
    },
    {
        id: 54,
        type: 'radio',
        category: 'python',
        subcategory: 'scope',
        title: 'Scope II',
        question: `What gets printed to the console?
        
~~~python
title = "Home"

def show_title():
    title = "About"
    print(title)

print(title)
show_title()
~~~`,
        options: [
            '\`About\`  \n\`Home\`',
            '\`Home\`  \n\`About\`',
            '\`About\`  \n\`About\`',
            '\`Home\`  \n\`Home\`',
            '\`Home\`',
            '\`About\`',
        ],
        random: true,
        answer: '\`Home\`  \n\`About\`',
        description: `We hit \`print(title)\` first. \`title\` is set to \`Home\`, so \`Home\` prints first. The next line reads \`show_title()\`, so we enter that function. Inside, \`title\` is set to \`About\`, so we finish this code by printing \`About\` on the next line.`
    },
    {
        id: 55,
        type: 'radio',
        category: 'python',
        subcategory: 'scope',
        title: 'Scope III',
        question: `What gets printed to the console?
        
~~~python
title = "Home"

def show_title():
    title = "About"
    print(title)

print(title)
~~~`,
        options: [
            '\`About\`  \n\`Home\`',
            '\`Home\`  \n\`About\`',
            '\`About\`  \n\`About\`',
            '\`Home\`  \n\`Home\`',
            '\`Home\`',
            '\`About\`',
        ],
        random: true,
        answer: '\`Home\`',
        description: `The function \`show_title\` is never called, so we ignore it. On the line \`print(title)\`, \`title\` is set to \`Home\`, so \`Home\` is printed to the console.`
    },
    {
        id: 56,
        type: 'radio',
        category: 'python',
        subcategory: 'scope',
        title: 'Scope IV',
        question: `What gets printed to the console?
        
~~~python
title = "About"

def show_title():
    title = "Home"

show_title()
print(title)
~~~`,
        options: [
            '\`About\`  \n\`Home\`',
            '\`Home\`  \n\`About\`',
            '\`About\`  \n\`About\`',
            '\`Home\`  \n\`Home\`',
            '\`Home\`',
            '\`About\`',
        ],
        random: true,
        answer: '\`About\`',
        description: `Don't make any assumptions just because we call \`show_title\`. It creates a variable within its local scope, returns \`None\`, and our program continues. The only thing it prints out is \`About\` from our global scope.`
    },
    {
        id: 57,
        type: 'radio',
        category: 'python',
        subcategory: 'classes-and-objects',
        title: '',
        question: `What does \`__self__\` refer to inside an instance method?`,
        options: [
            'the name we must use for every variable (attribute)',
            'the specific instance the method was called on',
            'the class definition in the program',
        ],
        random: true,
        answer: 'the specific instance the method was called on',
        description: `\`__self__\` is the object whose attributes and methods we are using.`
    },
    {
        id: 58,
        type: 'radio',
        category: 'python',
        subcategory: 'classes-and-objects',
        title: '',
        question: `How do we read an attribute named \`title\` from an object called \`book\`?`,
        options: [
            '\`book["title"]\`',
            '\`self.book\`',
            '\`book.title\`',
            '\`title(book)\`',
        ],
        random: true,
        answer: '\`book.title\`',
        description: `Dot notation reaches attributes on an object.`
    },
    {
        id: 59,
        type: 'radio',
        category: 'python',
        subcategory: 'classes-and-objects',
        title: '',
        question: `A \`Robot\` class has a method \`greet(self)\`. If \`robot\` is a \`Robot\` instance, how do we call \`greet\`?`,
        options: [
            '\`greet(robot)\`',
            '\`Robot.greet()\`',
            '\`robot.greet()\`',
            '\`robot.greet\`',
        ],
        random: true,
        answer: '\`robot.greet()\`',
        description: `We call the \`greet()\` method on our object \`robot\`.`
    },
    {
        id: 60,
        type: 'radio',
        category: 'python',
        subcategory: 'importing-modules',
        title: '',
        question: `You wrote a function \`greet\` in your own file called \`greetings.py\`. How do you use it in another file in the same folder?`,
        options: [
            '\`from greetings import greet\`',
            '\`from math import greet\`',
            '\`import greet\`',
            '\`from greet import greetings\`',
            'you can\'t import your own files',
        ],
        random: true,
        answer: '\`from greetings import greet\`',
        description: `Your own \`.py\` files count as modules. Import from it by the file name without \`.py\`.`
    },
    {
        id: 61,
        type: 'input',
        category: 'python',
        subcategory: 'importing-modules',
        title: '',
        question: `After \`import math\`, how do we read \`pi\` from the math module?`,
        options: [""],
        random: false,
        answer: "\\s*math.pi\\s*",
        description: `Answer: \`math.pi\`  \n
Qualified names use the module's dot attribute.`
    },
    {
        id: 62,
        type: 'radio',
        category: 'python',
        subcategory: 'input-and-output',
        title: '42',
        question: `The user types \`42\` and presses Enter. What does this store in \`answer = input("Number please: ")\`?`,
        options: [
            '\`42\`',
            '\`"42"\`',
            '\`None\`',
        ],
        random: true,
        answer: '\`"42"\`',
        description: `\`input()\` always returns text from whatever was typed. If we want it converted, then we need to add the appropriate function for that step.`
    },
    {
        id: 63,
        type: 'input',
        category: 'python',
        subcategory: 'input-and-output',
        title: '',
        question: `The user types \`5\` into both prompts. What does this print?
        
~~~python
a = input("first number: ")
b = input("second number: ")

print(a + b)
~~~`,
        options: [""],
        random: false,
        answer: "\\s*55\\s*",
        description: `Both values are strings because we do not change the data type with \`float()\` or \`int()\`. As a result, the \`+\` concatenates the two strings together.`
    },
    {
        id: 64,
        type: 'checkbox',
        category: 'python',
        subcategory: 'input-and-output',
        title: '',
        question: `Which of these user inputs make \`int(answer)\` crash with a \`ValueError\`?`,
        options: [
            '\`"42"\`',
            '\`"6.9"\`',
            '\`"fifty"\`',
            '\`""\` (the user pressed enter without typing)'
        ],
        random: true,
        answer: ['\`"6.9"\`', '\`"fifty"\`', '\`""\` (the user pressed enter without typing)'],
        description: `\`int()\` can only read whole numbers. A decimal string would need \`float()\` instead.`
    },
    {
        id: 65,
        type: 'input',
        category: 'python',
        subcategory: 'input-and-output',
        title: '',
        question: `What does \`f"{5432.1:,.2f"\` produce?`,
        options: [""],
        random: false,
        answer: "\\s*5,432.10\\s*",
        description: `Answer: \`5,432.10\`  \n\`,\` adds the thousands separator while \`.2f\` shows exactly two decimal places.`
    },
    {
        id: 66,
        type: 'radio',
        category: 'python',
        subcategory: 'input-and-output',
        title: '',
        question: `How many spaces print before \`ok\` in the expression \`print(f"[{'ok':>6}]")\`?`,
        options: [
            '\`0\`',
            '\`1\`',
            '\`2\`',
            '\`3\`',
            '\`4\`',
            '\`5\`',
            '\`6\`',
        ],
        random: false,
        answer: '\`4\`',
        description: `The \`>6\` makes the value 6 total characters wide and lines it up on the right. \`ok\` takes up 2 of those 6 spots, with 4 spaces remaining.`
    },
    {
        id: 67,
        type: 'input',
        category: 'python',
        subcategory: 'recursion',
        title: 'f recursion III',
        question: `What is the exact value of \`f(3)\`?
~~~python
def f(n):
    return 1 if n <= 1 else f(n - 1) + f(n - 2)
~~~`,
        options: [""],
        random: false,
        answer: "3",
        description: `Answer: \`3\`

f(3) \n
= f(2) + f(1) \n
= f(1) + f(0) + f(1) \n
= 1 + 1 + 1 \n
= 3
`
    },
    {
        id: 68,
        type: 'input',
        category: 'python',
        subcategory: 'recursion',
        title: 'f recursion IV',
        question: `What is the exact value of \`f(4)\`?
~~~python
def f(n):
    return 1 if n <= 1 else f(n - 1) + f(n - 2)
~~~`,
        options: [""],
        random: false,
        answer: "5",
        description: `Answer: \`5\`

f(4) \n
= f(3) + f(2) \n 
= f(2) + f(1) + f(1) + f(0) \n
= f(1) + f(0) + 1 + 1 + 1 \n
= 1 + 1 + 3 \n
= 5
`
    },
    {
        id: 69,
        type: 'input',
        category: 'python',
        subcategory: 'recursion',
        title: 'f recursion V',
        question: `How many total times is \`f\` called when evaluating \`f(4)\`? Don't forget to count the first call!
~~~python
def f(n):
    return 1 if n <= 1 else f(n - 1) + f(n - 2)
~~~`,
        options: [""],
        random: false,
        answer: "9",
        description: `Answer: \`9\`

To find the solution of \`f(4)\` let's expand:
- f(4) = f(3) + f(2)
- f(3) = f(2) + f(1)
- f(2) = f(1) + f(0)
- f(1) = 1
- f(0) = 1

Then work backward:
- f(2) = 1 + 1 = 2
- f(3) = 2 + 1 = 3
- f(4) = 2 + 3 = 5

Since we need to count every invocation, including repeated calls, we can represent this with a call tree:
~~~
f(4)                         1
├── f(3)                     2
│   ├── f(2)                 3
│   │   ├── f(1)             4
│   │   └── f(0)             5
│   └── f(1)                 6
└── f(2)                     7
    ├── f(1)                 8
    └── f(0)                 9
~~~
`
    },
]