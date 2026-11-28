# Nov - 2026
Current collection of everything I want to add for the C section

Phase 1 - Foundation

1. Setting up C and understanding compilation
    - What is C
    - History and significance
    - Setting up the development environment (GCC, Clang, IDEs)
    - What a compiler does
    - Source code (<code>.c</code>)
    - Header files (<code>.h</code>)
    - Compiling with GCC or Clang
    - Running compiled programs
    - Compiler errors vs runtime errors
    - <code>main()</code>
    - <code>#include &lt;stdio.h&gt;</code>
    - <code>return 0;</code>

    <code>main.c</code>, your source code -> <code>Compiler (gcc)</code>, translates C into machine code -> <code>Executable</code>, a program your computer can run

2. Variables and data types
    - int
    - char
    - float
    - double
    - unsigned
    - short
    - long
    - Constants (const)
    - Variable initialization
    - Declaration vs. assignment
    - Type conversions
    - Integer division
    - Overflow basics
    - Understand why this behaves differently from python: 
        ```
        int x = 5;
        int y = 2;

        printf("%d\n", x / y);  // 2
        ---

3. Operators and expressions
    - Arithmetic: +, -, *, /, %
    - Comparison: ==, !=, >, <, >=, <=
    - Logical: &&, ||, !
    - Assignment: =, +=, -=, etc.
    - Increment/decrement: ++, --
    - Operator precedence
    - Bitwise operators: &, |, ^, ~, <<, >> (save the deeper understanding for later)

4. Input and Output
    - printf()
    - Format specifiers: %d, %f, %c, %s, %p
    - scanf()
    - Reading user input
    - Newline characters (\n)
    - Escape characters
    - Basic input validation
    - Why scanf() can be tricky

    4.5 Projects
    - Calculator
    - Temperature converter
    - Simple receipt generator
    - Age calculator

Phase 2 - logic and control flow

5. Conditionals
    - if
    - else
    - else if
    - Nested conditionals
    - Boolean logic
    - Truthiness in C (zero is false, nonzero is true)
    - switch
    - Ternary operator

6. Loops
    - for
    - while
    - do while
    - Nested loops
    - break
    - continue
    - Infinite loops
    - Loop counters
    - Off-by-one errors
    - Jump statements (break, continue, return, goto)

7. Functions
This is one of the most important topics.
    - Function declarations/prototypes
    - Function definitions
    - Function calls
    - Parameters
    - Arguments
    - Return values/ types
    - void
    - Scope
    - Local variables
    - Global variables
    - Pass-by-value
    - Breaking programs into smaller functions, example:
        ```
        int add(int a, int b) {
            return a + b;
        }

        int main(void) {
            int result = add(5, 3);

            printf("%d\n", result);

            return 0;
        }
        ```

8. Arrays
    - Declaring arrays
    - Initializing arrays
    - Indexing
    - Array length
    - Iterating over arrays
    - Modifying array elements
    - Bounds and out-of-bounds access
    - Multidimensional arrays
    - Understand that C arrays do not automatically grow like python lists
        ```
        int numbers[5] = {10, 20, 30, 40, 50};
        ```

    8.5 Projects
    - Number guessing game
    - Quiz application
    - Grade calculator
    - Tic-tac-toe board

Phase 3 — Memory and pointers
This is where C starts becoming fundamentally different from the languages you're accustomed to.

I would dedicate an entire phase to this rather than rushing through it.
9. Memory fundamentals
Learn:
    - What memory is
    - Bytes and addresses
    - Binary and hexadecimal
    - How variables occupy memory
    - Stack memory (conceptually)
    - Memory addresses
    - The relationship between a variable and its address
    - Understand that <code>int x = 10</code> has the variable <code>x</code> stores the value <code>10</code>, but it also occupies some location in memory

10. Pointers
Learn in this order:
    - What a memory address is
    - The address-of operator &
    - What a pointer variable stores
    - Declaring pointers
    - Dereferencing with *
    - Modifying a value through a pointer
    - Pointer assignment
    - NULL pointers
    - Pointer types
    - Pointer mistakes
    - Pointer arithmetic
    - Example:
        ```
        int x = 10;
        int *ptr = &x;

        printf("%d\n", x);    // 10
        printf("%p\n", (void *)ptr);  // Address of x
        printf("%d\n", *ptr);  // 10

        *ptr = 50;

        printf("%d\n", x);    // 50
        ```

11. Pointers and functions
This is where pointers become practical.
    - Passing pointers to functions
    - Modifying variables outside a function
    - Simulating pass-by-reference
    - Returning pointers (with appropriate lifetime considerations)
    - Pointer parameters
    - const pointers and pointers to const data
        ```
        // Example:
        void change_value(int *ptr) {
            *ptr = 100;
        }

        int main(void) {
            int x = 5;

            change_value(&x);

            printf("%d\n", x); // 100
        }
        // This is particularly important because C functions receive arguments by value, but passing a pointer allows the function to modify the original object.
        ```

12. Arrays and pointers
This topic deserves its own section because it connects two concepts you just learned.
    - Relationship between arrays and pointers
    - Array decay
    - Pointer arithmetic
    - Indexing vs. pointer arithmetic
    - Passing arrays to functions
    - Why array length often needs to be passed separately
    - Pointer traversal
    - Pointer differences
13. Strings
C strings are not the same as Python strings.

Learn:
    - Character arrays
    - Null terminator ('\0')
    - String literals
    - char * vs. char[]
    - strlen()
    - strcpy()
    - strncpy() and its limitations
    - strcmp()
    - strcat()
    - String input
    - Buffer sizes
    - Buffer overflow
    - Safe string handling
    - Example: 
        ```
        char name[] = "Paul";

        // Memory contains five characters:
        // P a u l \0
        // That terminating character is fundamental to how C handles strings.
        ```

    13.5 Projects
    - string reversal
    - palindrome checker
    - word counter
    - basic text analyzer
    - string comparison program

Phase 4 — Managing memory manually
14. Dynamic memory allocation
Now introduce the heap and dynamic memory.

Learn:
    - Stack vs. heap
    - Why dynamic allocation exists
    - malloc()
    - calloc()
    - realloc()
    - free()
    - Checking for allocation failure
    - Memory leaks
    - Dangling pointers
    - Double freeing
    - Use-after-free
    - Ownership of memory
    - Example:
        ```
        int *value = malloc(sizeof(*value));

        if (value == NULL) {
            return 1;
        }

        *value = 50;

        printf("%d\n", *value);

        free(value);
        value = NULL;
        // You should understand why you might use malloc instead of simply declaring int value = 50;
        ```
    - Exercise progression:
        - Dynamically allocate one integer.
        - Dynamically allocate an array of 5 integers.
        - Allow the user to specify the array size.
        - Resize the array with realloc().
        - Write a function that allocates and returns an array.
        - Properly free all allocated memory.

15. Structs
Learn how to group related information.
    - struct
    - Struct members
    - Initialization
    - Accessing members with .
    - Accessing members through pointers with ->
    - Passing structs to functions
    - Passing pointers to structs
    - Nested structs
    - Unions
    - typedef
    - Example:
        ```
        struct Person {
            char name[50];
            int age;
        };

        int main(void) {
            struct Person person = {"Paul", 25};

            printf("%s\n", person.name);
            printf("%d\n", person.age);

            return 0;
        }

        // then pointers

        struct Person *ptr = &person;

        printf("%s\n", ptr->name);
        ```

16. Structs + dynamic memory
Now combine what you've learned.
    - Dynamically allocating structs
    - Dynamically allocating members
    - Structs containing pointers
    - Memory ownership
    - Copying structs
    - Shallow copy vs. deep copy
    - Example conceptual structure:
        ```
        struct Person {
            char *name;
            int age;
        };
        // why is name a pointer instead of a fixed-size array? What does that mean for allocating and freeing memory?
        ```

Phase 5 — Intermediate C
17. File handling
Learn how to interact with files.
    - FILE *
    - fopen()
    - fclose()
    - fprintf()
    - fscanf()
    - fgets()
    - fread()
    - fwrite()
    - File modes ("r", "w", "a", "rb", "wb")
    - Error handling
    - EOF

    17.5 Projects:
    - Save/load a contact list
    - Read a text file and count words
    - CSV parser
    - Simple logging system

18. Header files and multiple files
Learn how to organize programs beyond one giant .c file.
    - .h files
    - .c files
    - Header guards
    - #include
    - Function prototypes
    - Definitions vs. declarations
    - Compilation of multiple files
    - Linking
    - Example organization:
        ```
        calculator/
        ├── main.c
        ├── math_functions.c
        └── math_functions.h
        ```

19. Preprocessor
    - #include
    - #define
    - Macros: Understand macros before using them heavily.
    - Conditional compilation
    - #ifdef
    - #ifndef
    - #endif
    - Header guards

20. Enumerations and other useful types
    - enum
    - typedef
    - union
    - sizeof
    - Type qualifiers
    - const
    - volatile (conceptual introduction)
    - Integer type sizes
    - stdint.h (int32_t, uint8_t, etc.)

Phase 6 — Data structures in C: At this point you have the skills to implement data structures yourself instead of relying on built-in collections.

21. Linked lists
    - Nodes
    - Node pointers
    - Head pointers
    - Traversal
    - Insert
    - Delete
    - Search
    - Dynamic allocation
    - Memory cleanup

22. Stacks and queues
Implement them using:
    - Arrays
    - Linked lists
    - Learn:
        - Push/pop
        - Enqueue/dequeue
        - Front/back
        - Capacity
        - Overflow/underflow

23. Hash tables
    - Hash functions
    - Hash collisions
    - Chaining
    - Open addressing
    - Dynamic memory
    - Resizing

24. Trees
    - Binary trees
    - Binary search trees
    - Tree traversal
    - Recursion
    - Node allocation
    - Tree destruction

25. Algorithms: Now revisit algorithms you may already know, but implement them in C.
    - Searching
    - Sorting
    - Recursion
    - Binary search
    - BFS
    - DFS
    - Big-O
    - Memory/time tradeoffs

Phase 7 — Debugging and writing better C: This should be taught throughout the curriculum, but eventually you should focus on it explicitly.

26. Debugging
    - Reading compiler warnings
    - Using -Wall -Wextra
    - Debugging with GDB
    - Breakpoints
    - Stepping through code
    - Inspecting variables
    - Inspecting memory
    - Stack traces

27. Common C bugs: You should learn how to identify and fix:
    - Segmentation faults
    - Buffer overflows
    - Uninitialized variables
    - Out-of-bounds array access
    - Null pointer dereferences
    - Memory leaks
    - Dangling pointers
    - Double frees
    - Integer overflow
    - Incorrect format specifiers
    - Undefined behavior

28. Testing
    - Writing test functions
    - Assertions (assert)
    - Testing edge cases
    - Testing boundary conditions
    - Separating program logic from input/output
    - Automated testing
    - Valgrind
    - AddressSanitizer
    - Useful compiler command as you progress: <code>gcc -Wall -Wextra -Wpedantic -g main.c -o program</code>
    - And eventually: <code>gcc -fsanitize=address -g main.c -o program</code>

Phase 8 — Advanced C and systems programming: These aren't necessary to be competent at C, but they're where you go when you want to understand systems, embedded software, operating systems, or performance-sensitive programming.

29. Bit manipulation
    - Binary representation
    - Bitwise AND
    - Bitwise OR
    - XOR
    - NOT
    - Shifts
    - Bit masks
    - Setting bits
    - Clearing bits
    - Checking bits
30. Memory layout
    - Stack
    - Heap
    - Static/global memory
    - Text/code segment
    - Process memory
    - Alignment
    - Padding
    - Struct layout
31. Function pointers
    - Pointer to a function
    - Passing functions as arguments
    - Callbacks
    - Function pointer arrays
32. Advanced pointers
    - Pointer-to-pointer (int **)
    - Multilevel pointers
    - Dynamic multidimensional arrays
    - Complex pointer declarations
    - Pointer arithmetic
    - void *
33. System programming
Depending on your goals:
    - Processes
    - Threads
    - POSIX APIs
    - File descriptors
    - Sockets
    - Networking
    - Signals
    - Concurrency
    - Mutexes
    - Shared memory
34. Embedded C (optional specialization)
If you eventually pursue embedded or firmware development:
    - Hardware registers
    - Memory-mapped I/O
    - volatile
    - Microcontrollers
    - Interrupts
    - Timers
    - UART
    - SPI
    - I2C
    - GPIO
    - Cross-compilation

Projects to build along the way
- helps make sure the concepts actually stick
- can progress from super basic, and then can revisit them and add more advanced features

1. Calculator: Variables, input, operators, conditionals, functions.
2. Number guessing game: Loops, random numbers, functions, validation.
3. Tic-tac-toe: Arrays, loops, functions, game logic.
4. Contact manager: Structs, strings, arrays, searching, file storage.
5. Dynamic linked list: Pointers, structs, malloc, free, insertion, deletion.
6. File-based database: Dynamic arrays, file I/O, memory management, searching, data organization.
7. Mini command-line shell: Processes, strings, parsing, system calls. (Advanced)