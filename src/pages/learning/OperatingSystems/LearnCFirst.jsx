import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import FromSourceCodeToExecutable from '../../../assets/OperatingSystems/LearnCFirst/from source code to executable.png'
import PointerMentalModel from '../../../assets/OperatingSystems/LearnCFirst/pointer mental model.png'
import StackVsHeap from '../../../assets/OperatingSystems/LearnCFirst/stack vs heap.png'
import WhereEachCDeclarationLives from '../../../assets/OperatingSystems/LearnCFirst/where each c declaration lives and for how long.png'

export default function LearnCFirst() {
    const quizImports = {
        operatingSystems: () => import('../../../pages/quiz/database/OperatingSystemsQuestions.js')
    }

    const helloProgram = `#include <stdio.h>

int main(void) {
    printf("Hello from CLP!\\n");
    return 0;
}`

    const compileHello = `gcc -Wall -Wextra -g hello.c -o hello`

    const runHello = `./hello`

    const basicCTyes = `int process_count = 4;
long total_bytes = 4096;
double cpu_usage = 72.5;
char state = 'R';`

    const sizeMatters = `printf("int: %zu bytes\\n", sizeof(int));
printf("long: %zu bytes\\n", sizeof(long));`

    const sizeMattersOutput = `int: 4 bytes
long: 8 byes`

    const ifAndFor = `// if statement
if (process_count > 10) {
    printf("Many processes are running\\n");
} else {
    printf("Process count is manageable\\n");
}
    
// basic loop
for (int i = 0; i < 5; i++) {
    printf("%d\\n", i);
}`

    const additionFunction = `int add(int first, int second) {
    return first + second;
}
    
int result = add(10, 20);
printf("%d\\n", result);`

    const voidFunction = `void print_message(void) {
    printf("Operating systems are fun!\n");
}`

    const arraysInC = `int values[4] = {10, 20, 30, 40};
printf("%d\\n", values[0]);
printf("%d\\n", values[3]);`

    const arraysInCOutput = `10
40`

    const outOfBounds = `printf("%d\\n", values[10]);`

    const findNumberOfElements = `size_t count = sizeof(values) / sizeof(values[0]);`

    const hello = `char message[] = "Hello";`

    const printString = `printf("%s\\n", message);`

    const howSnprintfWorks = `snprintf(destination, max_size, "template text", value1, value2, ...);`

    const safeBuffer = `char buffer[64];

snprintf(
    buffer,
    sizeof(buffer),
    "Process ID: %d",
    42
);`

    const stringLength = `char word[] = "Hello";
int length = strlen(word); // length is 5
`

    const stringCompare = `char a[] = "Apple";
char b[] = "Apple";

if (strcmp(a, b) == 0) {
    // They match!
}
`

    const memoryCopy = `char source[] = "Hello";
char destination[6]; // Needs 6 slots: 5 letters + 1 end marker

// Copy 6 bytes from source into destination
memcpy(destination, source, 6); 
`

    const pointer = `int value = 10;
int *pointer = &value;`

    const printTen = `printf("%d\\n", *pointer);
// 10`

    const modifyViaPointer = `*pointer = 25;
printf("%d\\n", value);
// 25`

    const unmodifiedValue = `void set_value(int value) {
    value = 100;
}
    
int number = 10;
set_value(number);

printf("%d\\n", number);
// 10
`

    const modifiedValue = `void set_value(int *value) {
    *value = 100;
}

int main(void) {
    int number = 10;

    set_value(&number);
    printf("%d\\n", number);

    return 0;
}
// 100`

    const nullPointer = `int *pointer = NULL;
*pointer = 10; // crash!`

    const checkNullPointer = `if (pointer != NULL) {
    printf("%d\\n", *pointer);
}`

    const passArrayToFunction = `void print_values(const int *values, size_t count) {
    for (size_t i = 0; i < count; i++) {
        printf("%d\\n", values[i]);
    }
}
  
// ...

int values[] = {10, 20, 30};

print_values(
    values,
    sizeof(values) / sizeof(values[0])
);`

    const structures = `struct ProcessInfo {
    int id;
    char state;
    long memory_bytes;
};

struct ProcessInfo process;

process.id = 42;
process.state = 'R';
process.memory_bytes = 4096;

printf("PID: %d\\n", process.id);`

    const typedef = `typedef struct {
    int id;
    char state;
    long memory_bytes;
} ProcessInfo;
 
// ...

ProcessInfo process;`

    const pointersToStructures = `void print_process(const ProcessInfo *process) {
    printf("PID: %d\\n", process->id);
    printf("State: %c\\n", process->state);
}`

    const allocatingHeapMemory = `#include <stdio.h>
#include <stdlib.h>

int main(void) {

    // memory is allocated from the heap via malloc
    int *value = malloc(sizeof(*value));

    // check whether allocation succeeded
    if (value == NULL) {
        fprintf(stderr, "Memory allocation failed\\n"); // fprintf works like printf except its first argument specifies where to send output
        return 1;
    }

    // we can now use allocated memory
    *value = 50;
    printf("%d\\n", *value);

    // when the memory is no longer needed we release it with free
    free(value);
    value = NULL;

    return 0;
}`

    const howManyNumbers = `int count;

printf("How many numbers? ");
scanf("%d", &count);

int *numbers = malloc(count * sizeof(int));`

    const createNumbersBad = `// no bueno
int* create_numbers(void) {
    int numbers[3] = {10, 20, 30};
    return numbers;
}`

    const createNumbersGood = `int* create_numbers(void) {
    int *numbers = malloc(3 * sizeof(int));

    if (numbers == NULL) {
        return NULL;
    }

    numbers[0] = 10;
    numbers[1] = 20;
    numbers[2] = 30;

    return numbers;
}`

    const dynamicStructure = `struct Node {
    int value;
    struct Node *next;
};

// ...
 
// and then whenever you need a new node
struct Node *new_node = malloc(sizeof(*new_node));`

    const memoryLeak = `int *value = malloc(sizeof(*value));
value = NULL;

// ...

// use-after-free
free(value);
printf("%d\\n", *value);

// ...

// or the double free
free(value);
free(value);`

    const assignNull = `free(value);
value = NULL;`

    const enums = `typedef enum {
    PROCESS_READY,
    PROCESS_RUNNING,
    PROCESS_BLOCKED,
    PROCESS_TERMINATED
} ProcessState;
 
// ...

ProcessState state = PROCESS_READY;`

    const define = `#define MAX_PROCESSES 128`

    const typedConstants = `const int max_processes = 128;`

    const threePermissions = `#define PERMISSION_READ    (1U << 0)
#define PERMISSION_WRITE   (1U << 1)
#define PERMISSION_EXECUTE (1U << 2)`

    const bitPatterns = `READ       001
WRITE      010
EXECUTE    100`

    const bitwiseOr = `unsigned int permissions =
    PERMISSION_READ | PERMISSION_WRITE;`

    const bitwiseAnd = `if (permissions & PERMISSION_WRITE) {
    printf("Write permission enabled\\n");
}`

    const complementedMask = `permissions &= ~PERMISSION_WRITE;`

    const calculatorH = `// calculator.h
#ifndef CALCULATOR_H
#define CALCULATOR_H

int add(int first, int second);

#endif`

    const calculatorC = `// calculator.c
#include "calculator.h"

int add(int first, int second) {
    return first + second;
}`

    const mainC = `// main.c
#include <stdio.h>

#include "calculator.h"

int main(void) {
    printf("%d\\n", add(10, 20));
    return 0;
}`

    const compileBothSourceFiles = `gcc -Wall -Wextra -g main.c calculator.c -o calculator`

    const fOpen = `#include <stdio.h>

int main(void) {
    FILE *file = fopen("config.txt", "r");

    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    fclose(file);
    return 0;
}`

    const puttingItAllTogether = `#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

#define PERMISSION_READ  (1U << 0)
#define PERMISSION_WRITE (1U << 1)

typedef struct {
    int id;
    char name[32];
    uint8_t permissions;
} Task;

void print_task(const Task *task) {
    printf("Task ID: %d\n", task->id);
    printf("Name: %s\n", task->name);

    if (task->permissions & PERMISSION_READ) {
        printf("Read permission enabled\n");
    }

    if (task->permissions & PERMISSION_WRITE) {
        printf("Write permission enabled\n");
    }
}

int main(void) {
    Task *task = malloc(sizeof(*task));

    if (task == NULL) {
        perror("malloc");
        return 1;
    }

    task->id = 42;
    snprintf(task->name, sizeof(task->name), "background-worker");
    task->permissions = PERMISSION_READ | PERMISSION_WRITE;

    print_task(task);

    free(task);
    task = NULL;

    return 0;
}`


    return (
        <div className="container">
            <h1>Learn C First</h1>

            <p>Many operating system interfaces are designed around C. Linux system calls are exposed through C functions, kernels are largely written in C, and tools such as xv6 use C to demonstrate how processes, memory, scheduling, and file systems work internally.</p>

            <p>You do not need to become an expert C programmer. However, you should be comfortable reading small C programs, compiling them, working with pointers, and managing memory explicitly.</p>

            <blockquote>
                <p>Why is C used anyway? Isn't it super old? </p>
            </blockquote>

            <p>Uh... yeah it is. But more importantly C give programmers direct control over memory and hardware while still providing usefull abstractions such as functions, structures, and data types. Unlike languages like Python or Java, C does not normally provide automatic memory management, built-in bounds checking, or a large runtime environment. This makes C less forgiving, but it also makes important system behavior visible.</p>

            <p>When a C program allocates memory, opens a file, creates a thread, or communicates with the OS, there is usually very little hidden between the program and the underlying OS interface.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {helloProgram}
                </SyntaxHighlighter>
            </div>

            <ul>
                <li>Every executable C program includes a function named <code>main</code>, and it is always the entry point to the program.</li>
                <li>The <code>#include</code> line makes declarations from the standard input-output library available to the program. The <code>printf</code> function will print formatted output.</li>
                <li><code>int</code> is the return type of the function and is short for <strong>integer</strong>. Because this is the <code>main</code> function, the return value is the <em>exit code</em> of the program. <code>0</code> means success, anything else means failure.</li>
                <li>The opening bracket, <code>&#123;</code> is the start of the function body</li>
                <li>The value returned, <code>return 0</code> returns the <code>0</code> value (an integer) from the function. Again, this is the exit code because it is the <code>main</code> function.</li>
                <li><code>;</code> at the end of <code>return 0;</code> is required in C to terminate statements</li>
                <li>the closing bracket, <code>&#125;</code> denotes the end of the function's body</li>
            </ul>

            <p>Save the program as <code>hello.c</code>, and then compile it:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {compileHello}
                </SyntaxHighlighter>
            </div>

            <p>Then run the generated executable:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {runHello}
                </SyntaxHighlighter>
            </div>

            <p>You should see <code>Hello from CLP!</code> The compiler flags used here are useful throughout the lessons:</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Flag</th>
                        <th>Purpose</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>-Wall</code></td>
                        <td>Enables common compiler warnings</td>
                    </tr>
                    <tr>
                        <td><code>-Wextra</code></td>
                        <td>Enables additional warnings</td>
                    </tr>
                    <tr>
                        <td><code>-g</code></td>
                        <td>Includes debugging information</td>
                    </tr>
                    <tr>
                        <td><code>-o hello</code></td>
                        <td>Names the generated executable <code>hello</code></td>
                    </tr>
                </tbody>
            </table>

            <blockquote>
                <p>Always pay attention to compiler warnings. In systems programming, a warning about an invalid pointer, incorrect type, or uninitialized value often indicates a real bug!</p>
            </blockquote>

            <h2>From source code to executable</h2>

            <p>The source file you write is not directly executed by the CPU. </p>

            <p><img className="img-in-reading" src={FromSourceCodeToExecutable} alt="how the code you write becomes an executable program" /></p>

            <p>Your source file never contains the code for <code>printf</code>, so how does it end up running without crashing? Well, the linker is the stage that connects your call to an implementation that lives somewhere else.</p>

            <p>The <strong>preprocessor</strong> handles directives such as <code>#include</code> and <code>#define</code>.</p>

            <p>The <strong>compiler</strong> translates C code into lower-level instructions. The <strong>assembler</strong> converts those instructions into <strong>machine code</strong>., and the <strong>linker</strong> combines your code with required libraries.</p>

            <blockquote>
                <p>The <code>gcc</code> command usually performs all thses steps for you!</p>
            </blockquote>

            <h2>Variables and basic types</h2>

            <p>C is <strong>statically typed</strong>, which means every variable has a declared type.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {basicCTyes}
                </SyntaxHighlighter>
            </div>

            <p>Common types include...</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Used for</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>char</code></td>
                        <td>Character or small integer</td>
                    </tr>
                    <tr>
                        <td><code>int</code></td>
                        <td>General-purpose integer</td>
                    </tr>
                    <tr>
                        <td><code>long</code></td>
                        <td>Larger integer</td>
                    </tr>
                    <tr>
                        <td><code>float</code></td>
                        <td>Single-precision decimal value</td>
                    </tr>
                    <tr>
                        <td><code>double</code></td>
                        <td>Double-precision decimal value</td>
                    </tr>
                </tbody>
            </table>

            <p>The exact size of some C types can vary between platforms. We use <code>sizeof</code> when the size matters:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {sizeMatters}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="console" style={tomorrow} className="code-snippet">
                    {sizeMattersOutput}
                </SyntaxHighlighter>
            </div>

            <p>Here we have <code>uint32_t</code> representing an unsigned 32-bit integer, while <code>int64_t</code> represents a signed 64-bit integer.</p>

            <blockquote>
                <p>What was printed is what the sizes are on my machine. Give it a try and see what yours are!</p>
            </blockquote>

            <h2>Control Flow and Functions</h2>

            <p>Conditionals and loops in C will look farmiliar if you have used Java, JavaScript, or C++.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {ifAndFor}
                </SyntaxHighlighter>
            </div>

            <p>Functions declare the type of their return value and each parameter, and then can be called:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {additionFunction}
                </SyntaxHighlighter>
            </div>

            <p>A function that returns no value uses the <code>void</code> type. In the next function, there are also no parameters so we write <code>void</code> inside the parameter list to explicitly state that the function accepts no arguments.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {voidFunction}
                </SyntaxHighlighter>
            </div>

            <blockquote>
                <p>What about with <code>main</code>? There is no <code>void</code> there.</p>
            </blockquote>

            <p>Good catch! The C standard defines two ways to write a <code>main</code> function with no arguments: <code>int main()</code> <em>or</em> <code>int main(void)</code>. Unlike normal functions, the standard guarantees that wrting <code>main</code> without <code>void</code> will work as expected as your program's starting point.</p>

            <h2>Arrays</h2>

            <p>An array stores multiple values of the same type in consecutive memory locations. Arrays also start indexing at zero.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {arraysInC}
                </SyntaxHighlighter>
            </div>


            <div className="">
                <SyntaxHighlighter language="terminal" style={tomorrow} className="code-snippet">
                    {arraysInCOutput}
                </SyntaxHighlighter>
            </div>

            <p>C does not automatically check whether an index is within the array's bounds. Using our example from above, the following code is invalid:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {outOfBounds}
                </SyntaxHighlighter>
            </div>

            <p>The compiler may not stop you, but the program may read unrelated memory, produce an incorrect result, or crash. This is one of the most important differences between C and many higher-level languages.</p>

            <p>There is no quick way to check the number of elements in an array, it must be calculated.</p>

            <p><code>sizeof()</code> gives the total size of the array, while <code>sizeof(nameOfArray[someIdx])</code> gives the size of one element.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {findNumberOfElements}
                </SyntaxHighlighter>
            </div>

            <blockquote>
                <p>Dang, why doesn't C have that built-in as a function or method?</p>
            </blockquote>

            <p>Arrays in C are just raw blocks of memory with no extra metadata attached. C was orginally built for tiny computers with very little memory, so storing extra size numbers alongside every array wastes memory and slows things down. And if you are familiar with pointers (don't worry if you are not, we'll get to them in a second) when you pass an array to a function, it decays into a simple pointer to the first item in that array. A pointer only holds a memory address, and not how many items follow it.</p>

            <h2>Strings</h2>

            <p>C does not have a built-in string type. A string is represented as an array of characters ending with a special null character, written as <code>'\0'</code>.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {hello}
                </SyntaxHighlighter>
            </div>

            <p>The memory contains <code>'H' 'e' 'l' 'l' 'o' '\0'</code>. The null character tells string functions where the string ends.</p>

            <p>For output, you can print a string using <code>%s</code>.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {printString}
                </SyntaxHighlighter>
            </div>

            <h3>String functions</h3>

            <p>The standard string library provides helper functions such as <code>strlen</code>, <code>strcmp</code>, and <code>memcpy</code>, all from <code>&lt;string.h&gt;</code>.</p>

            <p><code>strlen</code> counts how many characters are in a string. It starts at the first letter and counts forware until it hits the invisible end marker, the null terminator. It does not count the end marker itself.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {stringLength}
                </SyntaxHighlighter>
            </div>

            <p><code>strcmp</code> checks if two strings have the exact same text. In C, trying something like <code>wordOne == wordTwo</code> checks if the two variables live at the same memory address, not if they contain the same letters. <code>strcmp</code> checks the actual letters one by one. If the strings match completely then a <code>0</code> is returned. If they do not match a positive or negative number based on alphabetical order is returned.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {stringCompare}
                </SyntaxHighlighter>
            </div>

            <p><code>memcpy</code> copies a specific number of raw bytes from one spot in memory to another. It does not care about text or null terminator. It just blindly copies whatever raw data you tell it to move. You need to give it the destination, the source, and how many bytes to copy.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {memoryCopy}
                </SyntaxHighlighter>
            </div>

            <h3>Buffer</h3>

            <p>A <strong>buffer</strong> is a temporary holding area in memory where your program puts data while working with said data.</p>

            <p>You must always ensure that a character buffer has enough space for both the text and the final null character. For safer formatted string construction, you should use <code>snprintf</code> over <code>sprintf</code>.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {howSnprintfWorks}
                </SyntaxHighlighter>
            </div>

            <ul>
                <li><code>destination</code> is the buffer where the the finished string will be saved.</li>
                <li><code>max_size</code> is the total size of your buffer, usually written as <code>sizeof(destination)</code>.</li>
                <li><code>"template text"</code> is the text you want to build, which optionally contains <code>%</code> placeholders where variables should go.</li>
                <li><code>value1, value2, ...</code> are the actual variables or numbers that will replace those <code>%</code> placeholders in order.</li>
            </ul>

            <p><code>snprintf()</code> will return a number telling you how many characters it wanted to write. If that number is equal to or bigger than your buffer size, you know your text got cut off.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {safeBuffer}
                </SyntaxHighlighter>
            </div>

            <p>The buffer size prevents the function from writing beyond the allocated array. For example, if your strings ends up being 10 characters long, but you only have 8 characters available, you will lose the last two characters.</p>

            <blockquote>
                <p>So who cares, it's just text.</p>
            </blockquote>

            <p>If your buffer is too small and you do not use safe limits, your program will silently overwrite other variables in memory, crash, or open up a security hole for hackers. C gives you direct access to raw memory with zero guardrails, meaning the buffer lies right next to all of your other program's data.</p>

            <p>Imagine in memory, we have 5 spots for <code>char name</code> and right next to it we have an integer <code>0</code>, represent the value of <code>is_admin</code>. In our program, the string literal <code>"Alexander"</code> (9 letters) is assigned to <code>name</code> by a user. There is no size limit set in place, so C keeps on writing <code>"nder"</code> right past the limit and right on top of <code>is_admin</code>'s memory space. <code>is_admin</code> has a value other than zero, meaning it results as <code>True</code>. You just gave access to a regular user!</p>

            <h2>Pointers</h2>

            <p>Pointers are the most important C concept for operating system programming, and can be kind of tough at first. A <strong>pointer</strong> is a variable that stores a memory address.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {pointer}
                </SyntaxHighlighter>
            </div>

            <ul>
                <li><code>value</code> stores the integer <code>10</code></li>
                <li><code>&value</code> means <em>the addres of <code>10</code></em></li>
                <li><code>pointer</code> stores that address</li>
                <li><code>int *</code> means <em>point to an integer</em></li>
            </ul>

            <p>You can then access the value stored at that address using the <strong>dereference operator</strong>.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {printTen}
                </SyntaxHighlighter>
            </div>

            <p>You are also able to modify the original variable through the pointer</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {modifyViaPointer}
                </SyntaxHighlighter>
            </div>

            <p>The pointer and the value are separate variables with their own storage. What connects them is not a copy of the data, but an address. The pointer does not contain the integer itself, it contains the address where the integer is stored.</p>

            <p><img className="img-in-reading" src={PointerMentalModel} alt="how memory stores a pointer vs an int" /></p>

            <h2>Why functions use pointers</h2>

            <p>C normally passes function arguments by value, which means the function receives a copy. Calling the function <em>does not</em> modify the original varaible.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {unmodifiedValue}
                </SyntaxHighlighter>
            </div>

            <p>This means if you want to modify the original value, we pass in the value's address.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {modifiedValue}
                </SyntaxHighlighter>
            </div>

            <p>Pointers allow functions to modify existing data, return multiple results, and work efficiently with large structures without copying them. OS interfaces frequently use pointers to exchange buffers, structures, and status information.</p>

            <h2>Null Pointers</h2>

            <p>A pointer that does not currently refer to a valid object should be set to <code>NULL</code>. However, you should <em>never</em> dereference a null pointer, as doing so will usually crash the program or worse: cause undefine behavior.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {nullPointer}
                </SyntaxHighlighter>
            </div>

            <p>Before using a pointer returned by a function, you should check that it is valid.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {checkNullPointer}
                </SyntaxHighlighter>
            </div>

            <h2>Arrays and pointers</h2>

            <p>Arrays and pointers are closely related in C. When passed to a function, an array usually becomes a pointer to its first element.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {passArrayToFunction}
                </SyntaxHighlighter>
            </div>

            <p>The function receives both the pointer and the number of elements because the pointer alone does not contain the array's length.</p>

            <p>The <code>const</code> keyword means the function promises not to modify the array through this pointer. We use <code>const</code> whenever a function only needs to read data.</p>

            <h2>Structures</h2>

            <p>A structure groups related values into one type. Let's create and access the structure.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {structures}
                </SyntaxHighlighter>
            </div>

            <p>Structures are heavily used in OS programming. They can represent processes, files, memory regions, network addresses, and many other system objects.</p>

            <p>A common style uses <code>typedef</code> to create a shorter type name.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {typedef}
                </SyntaxHighlighter>
            </div>

            <h2>Pointers to structures</h2>

            <p>When you have a pointer to a structure, you can access its fields using the <code>-&gt;</code> operator.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {pointersToStructures}
                </SyntaxHighlighter>
            </div>

            <p>So essentially this: <code>process-&gt;id</code> is equal to this: <code>(*process).id</code>. The arrow syntax is easier to read and is used extensively in C system codes.</p>

            <h2>Stack and heap memory</h2>

            <p>C programs commonly use important memory regions: the <strong>stack</strong> and the <strong>heap</strong>.</p>

            <p>Local variables are typically stored on the stack. When variables are defined within a function, they exist while the function is executing. When the function returns, its stack frame is reclaimed, meaning the data is cleared and ready for reuse.</p>

            <blockquote>
                <p>Typically because compilers can optimize variables into CPU registers or handle local variables differently. And if the variables are <code>static</code> or placed in dynamically allocated memory then the stack does not apply.</p>
            </blockquote>

            <p>The heap is used for memory that must remain available until the program explicitly releases it. The stack and heap regions differ in who ends the lifetime of the memory.</p>

            <p><img className="img-in-reading" src={StackVsHeap} alt="stack vs heap" /></p>

            <p>Stack memory is reclaimed on its own when the function returns. Heap memory is reclaimed only if your code calls <code>free</code>. Skip that call and the block stays reserved for as long as the process runs, which is what a memory leak actually is.</p>

            <p>Memory is allocated from the heap using <code>malloc</code>.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {allocatingHeapMemory}
                </SyntaxHighlighter>
            </div>

            <p>Using <code>sizeof(*value)</code> instead of <code>sizeof(int)</code> keeps the allocation correct even if the pointer's type changes later.</p>

            <blockquote>
                <p>Who cares if memory is allocated? Why not just declare regular variables and let C do its thing?</p>
            </blockquote>

            <p>Regular variables are great because they are usually simpler and safer. However, they do have limitations.</p>

            <ol>
                <li><strong>You do not always know how much memory you need beforehand.</strong></li>

                <p>Suppose you're writing a program that asks a user how many numbers they want to enter. What if the user wants to write 10,000 numbers? Or how about just 3? If you make an array for 10,000 spaces, when the user wants to enter 3 that is a lot of wasted space!</p>

                <p>Instead you can allocate exactly the amount you need at runtime:</p>

                <div className="">
                    <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                        {howManyNumbers}
                    </SyntaxHighlighter>
                </div>

                <p>You are now able to allocate memory based on the user's input.</p>

                <li><strong>Memory can outlive a function</strong></li>

                <p>Imagine a function that creates an array and returns it. this is a terrible idea because the array you create inside the function is a local variable. Its lifetime ends when the function returns. However, returning the array means returning the array's address leaving you with a <em>dangling pointer</em>.</p>

                <div className="">
                    <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                        {createNumbersBad}
                    </SyntaxHighlighter>
                </div>

                <p>If you dynamically allocate the array, it remains allocated even after the funciton returns. The caller can use it and eventually free it.</p>

                <div className="">
                    <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                        {createNumbersGood}
                    </SyntaxHighlighter>
                </div>

                <li><strong>You can create data structures that grow and shrink.</strong></li>

                <p>When using things like a...</p>

                <ul>
                    <li>linked list</li>
                    <li>dynamically sized array</li>
                    <li>tree</li>
                    <li>graph</li>
                    <li>queue</li>
                </ul>

                <p>... you do not necessarily know how many elements these structures will contain when the program starts. You can allocate memory as needed and alow your data structure to grow as needed while the program is running.</p>

                <div className="">
                    <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                        {dynamicStructure}
                    </SyntaxHighlighter>
                </div>
            </ol>

            <h2>Common memory errors</h2>

            <p>Manual memory management makes several mistakes possible. A <strong>memory leak</strong> occurs when allocated memory is never released.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {memoryLeak}
                </SyntaxHighlighter>
            </div>

            <p>In the example above the program has lost the address returned by <code>malloc</code> so it can no longer call <code>free</code> on that memory. A <strong>use-after-free</strong> occurs when a program accesses memory after releasing it. A <strong>double free</strong> occurs when the same allocation is released twice.</p>

            <p>An <strong>invalid access</strong> occurs when a program reads or writes beyond an allocated region.</p>

            <p>These errors can cause crashes, corrupted data, security vulnerabilities, or unpredictable behavior. To avoid these, a useful habit to develop is to assign <code>NULL</code> after freeing a pointer:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {assignNull}
                </SyntaxHighlighter>
            </div>

            <p>This will not prevent evey memory bug, but it does make accidental reuse easier to detect.</p>

            <p><img className="img-in-reading" src={WhereEachCDeclarationLives} alt="where each c declaration lives in memory and for how long" /></p>

            <h2>Enums and Constants</h2>

            <p>An <strong>enumeration</strong> defines a group of named integer values. After declaring them you can use the type directly.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {enums}
                </SyntaxHighlighter>
            </div>

            <p>A common use case for enums is to give integers a named value, since the name is easier to understand than an unexplained integer.</p>

            <p>C can also support compile-time constants through <code>#define</code>.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {define}
                </SyntaxHighlighter>
            </div>

            <p>For typed constants, <code>const</code> is often clearer.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {typedConstants}
                </SyntaxHighlighter>
            </div>

            <h2>Bitwise Operations</h2>

            <p>Operating systems frequently store multiple boolean settings inside a single integer. <strong>Bitwise operations</strong> allow a program to manipulate individual bits. Suppose we define three permissions:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {threePermissions}
                </SyntaxHighlighter>
            </div>

            <p>Their bit patterns are as followed:</p>

            <div className="">
                <SyntaxHighlighter language="console" style={tomorrow} className="code-snippet">
                    {bitPatterns}
                </SyntaxHighlighter>
            </div>

            <p>The bitwise <code>OR</code> operator combines flags:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {bitwiseOr}
                </SyntaxHighlighter>
            </div>

            <p>This results in <code>permissions = 011</code>.</p>

            <p>The bitwise <code>AND</code> operator checks whether a flag is present:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {bitwiseAnd}
                </SyntaxHighlighter>
            </div>

            <p>A flag can be removed using <code>AND</code> with a complemented mask:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {complementedMask}
                </SyntaxHighlighter>
            </div>

            <p>For now, just understand that bit flags provide a compact way to represent permissions, options, and hardware states.</p>

            <h2>Header and source files</h2>

            <p>Small programs can live in a single source file. But larger programs are usually divided into multiple files. A <strong>header file</strong> contains shared declarations.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {calculatorH}
                </SyntaxHighlighter>
            </div>

            <p>The <code>#ifndef</code>, <code>#define</code>, and <code>#endif</code> lines form an <strong>include guard</strong>. They prevent the header from being processed more than once in the same source file. Next, we have another file that can use the function.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {calculatorC}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {mainC}
                </SyntaxHighlighter>
            </div>

            <p>We can then compile both source files together:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {compileBothSourceFiles}
                </SyntaxHighlighter>
            </div>

            <blockquote>
                <p>System-level projects often separate public interfaces into headers and implementations into source files.</p>
            </blockquote>

            <h2>Return values and error handling</h2>

            <p>C functions often report success or failure through their return value. For example, <code>fopen</code> returns a pointer to an opened file. But if the operation fails, it returns <code>NULL</code>.</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {fOpen}
                </SyntaxHighlighter>
            </div>

            <p>The <code>perror</code> function prints a message describing the most recent system or library error. <em>Do not</em> ignore return values from functions that can fail.</p>

            <p>Weak systems code assumes every operation succeeds. Reliable systems code checks errors and decides how to recover or terminate safely.</p>

            <h2>Putting it all together</h2>

            <p>The following program combines structures, pointers, dynamic memory, strings, and bit flags:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {puttingItAllTogether}
                </SyntaxHighlighter>
            </div>

            {/* Here we can test the user to see if they are ready to continue down operation systems

Two review sections: must be able to do and would be great if they could

Both have dropdowns to show answer, and links to where they could study if they can't hack it yet

*/}

            <p>You do not need to know every line by heart, but you do need to properly identify the structure, pointer, heap allocation, null check, field access, bit flags, and memory cleanup.</p>

            <h2>Practical C habits</h2>

            <ul>
                <li>Compile with warnings enabled: <code>gcc -Wall -Wextra -g program.c -o program</code></li>
                <li>Initialize variables before using them.</li>
                <li>Check pointers before dereferencing them.</li>
                <li>Check the return value of operations that can fail.</li>
                <li>Keep track of who owns dynamically allocated memory and where it should be released.</li>
                <li>Never assume that arrays automatically prevent out-of-bounds access.</li>
                <li>Clear code always wins over clever code.</li>
            </ul>

            <h2>Summary</h2>

            <p>C provides direct control over data and memory, which makes OS behavior easier to observe.</p>

            <p>For this course, the most important concepts are:</p>

            <ul>
                <li>Compiling and running C programs</li>
                <li>Understanding basic types and functions</li>
                <li>Working safely with arrays and strings</li>
                <li>Reading and modifying data through pointers</li>
                <li>Grouping related data with structures</li>
                <li>Allocating and releasing heap memory</li>
                <li>Checking return values and handling errors</li>
                <li>Using headers to organize larger programs</li>
                <li>Recognizing basic bitwise operations</li>
            </ul>

            <blockquote>
                <p>In C, your program works directly with memory addresses and resources, so it is responsible for using them correctly and releasing them when they are no longer needed.</p>
            </blockquote>







            <hr />

            <h2>Review</h2>



            <ReviewQuiz
                quizImports={quizImports}
                subcategory="learn-c-first"
            />
        </div>
    )
}

// To do:
// add what is here to C section. The C section needs to be updated with proper sections
// then remove all these notes and add drop down questions that challenge the user. If they do not get it provide links to the sections they suck at.

// Notes
// %d: format specifier used to print an integer
// when dividing two integers, C performs integer division. The decimal portion is discarded rather than rounded.
// %p: format specifier for	Memory addresses (pointers)
// (void *)ptr - type casting. the address is converted to a generic pointer so %p can accept it
// printf("%p\n", (void *)ptr); prints the memory addres of whatever ptr is. 
///////////
// for this:
// #include <stdio.h>

// int main() {
//     int numbers[] = {10, 20, 30, 40};
//     int *ptr = numbers;

//     printf("%d\n", *ptr);
//     printf("%d\n", *(ptr + 1));

//     return 0;
// }
// One important detail about pointer arithmetic: ptr + 1 doesn't necessarily move one byte. Because ptr is an int *, it moves forward by sizeof(int) bytes to the next integer element.

// This is important because dereferencing a NULL pointer is invalid and causes undefined behavior:

// int *ptr = NULL;
// printf("%d", *ptr); // ❌ Invalid

//////////////////////////////////////////////////////////
// Questions

// 1.) What does the following program print?

// #include <stdio.h>

// int main() {
//     int x = 7;
//     int y = 2;

//     printf("%d\n", x / y);

//     return 0;
// }

// Answer: 3
// alternative, change %d to %f for a float

// 2.) What does this program print out?

// #include <stdio.h>

// int main() {
//     int x = 5;
//     int *ptr = &x;

//     *ptr = 20;

//     printf("%d\n", x);

//     return 0;
// }

// - 5
// - 20
// - a memory address
// - a compliation error

// Answer: 20
// Description: You can modify a variable through its pointer
// - x is initalized to 5
// - ptr stores the address of x
// - *ptr = 20 follows the pointer to x and changes the value stored there to 20
// - printing x now prints 20

// 3.) During the build of a C program that calls printf, which stage connects that call to the library implementation of printf?

// the assembler - creates the printf declaration from the machine code
// the linker - resolves the call against the required library implementation
// the preprocessor - copies the complete printf implementation into the source
// the compiler executes printf and embeds its resulting output

// Answer: the linker - resolves the call against the required library implementation
// Description: The linker combines object code with required libraries and connects the program's printf reference to an implementation. The preprocessor only handles directives such as #includes and #define. Including stdio.h supplies declarations, but not the complete printf implementation

// 4.) A process obtains a heap block from malloc and then overwrites its only pointer to that block with NULL before calling free. Which memory error has occurred?

// - the allocator performs a double free during process termination
// - the heap block leaks after its address is discarded
// - the block is freed automatically when the pointer becomes NULL
// - the allocation moves to the stack and expires on return

// Answer: the heap block leaks after its address is discarded
// Description: Explanation: This is a memory leak: the allocation remains reserved, but the program has lost the address needed to release it. Assigning NULL changes only the pointer variable; it does not call free. This is distinct from use-after-free, where the block is released first and then accessed through a dangling pointer.

// 5.) A permissions value may already contain READ, WRITE, and EXECUTE flags. Which update guarantees that WRITE is cleared and EXECUTE is set while preserving every unrelated flag?

// - permissions ^ WRITE ^ EXECUTE
// - (permissions & ~WRITE) | EXECUTE
// - permissions | WRITE | EXECUTE
// - permissions & (~WRITE | EXECUTE)

// Answer: (permissions & ~WRITE) | EXECUTE
// Description: AND with ~WRITE clears the WRITE bit while leaving unrelated bits unchanged, and OR with EXECUTE then sets the EXECUTE bit. OR alone cannot clear WRITE, while XOR toggles flags and therefore depends on their previous states. The final alternative clears WRITE but does not force EXECUTE to become set.