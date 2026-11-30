import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import Request from '../../../assets/OperatingSystems/EssentialSystemTools/request.png'

export default function EssentialSystemTools() {
    const quizImports = {
        python: () => import('../../../pages/quiz/database/PythonQuestions.js')
    }

    const exampleProgram = `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main(void) {
    FILE *file = fopen("output.txt", "w");

    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    fprintf(file, "Hello from process %d\\n", getpid());
    fflush(file);

    printf("Process ID: %d\\n", getpid());
    printf("Press Enter to exit...\\n");

    getchar();

    fclose(file);
    return 0;
}`

    const man = `man ps`

    const manSearch = `\\process`

    const manLibraryFunctionsAndSystemInterfaces = `man printf
man fopen
man getpid`

    const manManualSectionNumbers = `man 2 write
man 3 fopen`

    const observeOuput = `Process ID: 502266
Press Enter to exit...`

    const totalyAwesomeProgram = `#include <stdio.h>

int main(void) {
    int *value = NULL;

    printf("%d\\n", *value);
    return 0;
}`

    return (
        <div className="container">
            <h1>Essential System Tools</h1>

            <p>Operating system concepts are easier to understand when you can observe them directly. Instead of only reading about processes, memory, files, and system calls, you should be able to answer questions that you think of in the moment, such as...</p>

            <ul>
                <li>Is this program still running?</li>
                <li>How much memory is it using?</li>
                <li>Which files has it opened?</li>
                <li>Why is it waiting?</li>
                <li>Which OS services is it requesting?</li>
                <li>Where did it crash?</li>
            </ul>

            <p>Linux provides several tools for answering these questions. Here we have a few tools that we will use through the lesson plan:</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Tool</th>
                        <th>What it helps you observe</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>man</code></td>
                        <td>Command and programming documentation</td>
                    </tr>
                    <tr>
                        <td><code>gcc</code></td>
                        <td>Compilation warnings and executable creation</td>
                    </tr>
                    <tr>
                        <td><code>ps</code></td>
                        <td>Currently running processes</td>
                    </tr>
                    <tr>
                        <td><code>top</code></td>
                        <td>Live CPU and memory usage</td>
                    </tr>
                    <tr>
                        <td><code>/proc</code></td>
                        <td>Detailed process and system information</td>
                    </tr>
                    <tr>
                        <td><code>strace</code></td>
                        <td>System calls made by a program</td>
                    </tr>
                    <tr>
                        <td><code>lsof</code></td>
                        <td>Open files and network sockets</td>
                    </tr>
                    <tr>
                        <td><code>gdb</code></td>
                        <td>Program execution and crashes</td>
                    </tr>
                </tbody>
            </table>

            <p>A useful way to organize them is by which part of a running program they let you see:</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>What you want to see</th>
                        <th>The tool(s) to select</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>The process itself: is it running, what is it consuming?</td>
                        <td><code>ps</code>, <code>top</code></td>
                    </tr>
                    <tr>
                        <td>Its open resources: files and sockets</td>
                        <td><code>lsof</code>, <code>/proc/PID/fd</code></td>
                    </tr>
                    <tr>
                        <td>The kernel boundary: which services it requests</td>
                        <td><code>strace</code></td>
                    </tr>
                    <tr>

                        <td>Its internals: execution state and crashes</td>
                        <td><code>gdb</code></td>
                    </tr>
                </tbody>
            </table>

            <p><code>ps</code> and <code>top</code> observe a process from the outside (as a row in a process table) while <code>gdb</code> can pause it mid-instruction and inspect its variables. <code>/proc</code> spans several of these layers.</p>

            <blockquote>
                <p>As always, you do not neet to memorize every option. The goal is to understand what each tool is for and how to use it when investigating a program.</p>
            </blockquote>

            <p>We will use this demo program throughout the chapter to perform the investigation:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {exampleProgram}
                </SyntaxHighlighter>
            </div>

            <p>Go ahead and save it as <code>observe.c</code>. This program opens a file, writes its process ID, and then waits for you to press Enter. Because it reamins running, we have time to inspect it from another terminal.</p>

            <h2><code>man</code>: Documentation lookup</h2>

            <p>The <code>man</code> command opens the system's manual pages. For example:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {man}
                </SyntaxHighlighter>
            </div>

            <p>This shows documentation for the <code>ps</code> command, including its options and examples. You can search inside a manual page by pressing <code>/</code> and entering a word:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {manSearch}
                </SyntaxHighlighter>
            </div>

            <p>You can press <code>n</code> to move to the next match and <code>q</code> to exit.</p>

            <p>Manual pages are also available for C library functions and system interfaces:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {manLibraryFunctionsAndSystemInterfaces}
                </SyntaxHighlighter>
            </div>

            <p>Sometimes the same name exists in multiple sections of the manual. For example, <code>printf</code> is a shell command on some systems and also a C library function. You are able to specify the section explidily using a <em>manual section number</em>. They are:</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Section</th>
                        <th>Contains</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>1</code></td>
                        <td>User commands</td>
                    </tr>
                    <tr>
                        <td><code>2</code></td>
                        <td>System calls</td>
                    </tr>
                    <tr>
                        <td><code>3</code></td>
                        <td>C library functions</td>
                    </tr>
                    <tr>
                        <td><code>4</code></td>
                        <td>File formats and configuration files</td>
                    </tr>
                    <tr>
                        <td><code>5</code></td>
                        <td>Convention and general concepts</td>
                    </tr>
                </tbody>
            </table>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {manManualSectionNumbers}
                </SyntaxHighlighter>
            </div>

            <p>The first opens the documentation for the <code>write</code> system call. The second opens the documentation for the <code>fopen</code> library function.</p>

            <h2><code>gcc</code>: compilation with useful warnings</h2>

            <p>Compile the sample program: <code>gcc -Wall -Wextra -g observe.c -o observe</code>. This creates an executable named <code>observe</code>. Go ahead and run the program with <code>./observe</code>. Your output should be something like:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {observeOuput}
                </SyntaxHighlighter>
            </div>

            <p>If anything is fu¢ked up the extra compiler flags we included will kick in and show us the issue. The compiler may detect uninitialized values, suspicious conversions, incorrect function arguments, and unused variables.</p>

            <ul>
                <li><code>-Wall</code>: enable common warnings</li>
                <li><code>-Wextra</code>: enable additional warnings</li>
                <li><code>-g</code>: include debugging information</li>
            </ul>

            <p>Treat warnings as problems to investigate rather than harmless messages to ignore.</p>

            <h2><code>ps</code>: Running-process inspection</h2>

            <p>Keep the sample program running and open another terminal. Use <code>ps</code> to find it: <code>ps -ef | grep observe</code></p>

            {/* Need to clean this section up */}

            <p>Some commonly obxerved states are:</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>State</th>
                        <th>Meaning</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>R</code></td>
                        <td>Running or ready to run</td>
                    </tr>
                    <tr>
                        <td><code>S</code></td>
                        <td>Interrupible sleep</td>
                    </tr>
                    <tr>
                        <td><code>D</code></td>
                        <td>Uninterruptible sleep, often waiting for I/O</td>
                    </tr>
                    <tr>
                        <td><code>T</code></td>
                        <td>Stopped</td>
                    </tr>
                    <tr>
                        <td><code>Z</code></td>
                        <td>Zombie</td>
                    </tr>

                </tbody>
            </table>





            <p>The important pieces to understand are the process ID, parent process ID, and command that initalized the process.</p>

            <h2><code>top</code>: Live system monitoring</h2>

            <p>While <code>ps</code> gives you a snapshot, <code>top</code> continuously updates process information. Simply run <code>top</code> and it shows system-wide information such as CPU usage, memory usage, load average, and the number of running processes.</p>

            {/* Need more explaination */}

            <h2><code>/proc</code>: Filesystem-based process exploration</h2>

            <p>Linux exposes information about running processes through a virtual file system called <code>/proc</code>. Each running process has a directory named after its PID. For process <code>123456</code> the directory is <code>/proc/123456</code>.</p>

            <p>This directory does not exist as orginary data stored on disk. The kernel generates its contents <em>dynamically</em>.</p>

            <p>We can then inspect the process status with <code>cat /proc/123456/status</code>. This includes information such as the process name, state, parent PID, thread count, and memory usage.</p>

            <h2><code>strace</code>: System-call observation</h2>

            <p>A C program can calculate values and modify its own memory without asking the operating system for help. However, opening a file, writing to the terminal, reading input, and exiting all require operation system services.</p>

            <p><code>strace</code> shows these requests. It sits at the boundary between the program and the kernel, and records each crossing</p>

            <p><img className="img-in-reading" src={Request} alt="How strace shows requests through a program's system calls" /></p>

            <p><code>strace</code> does not read your program's variables or step through its logic. It only sees the requests that leave the process, which is why arithmetic and memory updates produce no output at all.</p>

            <p>You call it through <code>strace ./observe</code></p>

            <h2><code>lsof</code>: open file and socket discovery</h2>

            <p>The name <code>lsof</code> stands for <strong>list open files</strong>. On Linux, the term <em>file</em> includes more than regular files. It can also include directories, devices, pipes, and network sockets. To inspect the files opened by the sample program, run: <code>lsof -p 123456</code>.</p>

            <p>You should find entries for the executable, shared libraries, terminal, and <code>output.txt</code></p>

            <p>To see which process has opened a specific file type <code>lsof output.txt</code>. This is usefule when a file cannot be deleted, unmounted, or modified because another process is using it.</p>

            <p>The main distinction between <code>/proc/&gt;PIT&lt;/fd</code> and <code>lsof</code> is convenience. <code>/proc</code> exposes the kernel's raw process information, while <code>lsof</code> collects and presents open resources in a more readable format.</p>

            <h2><code>gdb</code>: Program-execution debugging</h2>

            <p><code>gdb</code> allows you to pause a program, inspect variables, move through code one line at a time, and investigate crashes. Because we compiled the program with <code>-g</code>, debugging information is available.</p>

            <ul>
                <li>Start the debugger: <code>gdb ./observe</code></li>
                <li>You will enter the GDB prompt: <code>(gdb)</code></li>
                <li>Set a breakpoint at <code>main</code>: <code>break main</code></li>
                <li>Start the program: <code>run</code></li>
                <li>The program pauses before executing the first line of <code>main</code></li>
                <li>Move to the next source line: <code>next</code></li>
                <li>Inspect a variable: <code>print file</code></li>
                <li>Continue execution: <code>continue</code></li>
                <li>Exit GDB: <code>quit</code></li>
            </ul>

            <h3>Investigating a crash</h3>

            <p>Considered this total awesome program you just wrote:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {totalyAwesomeProgram}
                </SyntaxHighlighter>
            </div>

            <p>It's crashing! Let's figure out why...</p>

            <ul>
                <li>Compile it: <code>gcc -Wall -Wextra -g crash.c -o crash</code></li>
                <li>Start it inside GDB: <code>gdb ./crash</code></li>
                <li>Then run it: <code>run</code></li>
                <li>The program should stop when it attempts to dereference the null pointer.</li>
                <li>We then use <em>backtrace</em> to display the sequence of function calls that led to the crash.</li>
                <li>For this small program, the backtrace may contain only <code>main</code>. However, in larger programs, it helps identify which chain of function calls caused the failure.</li>
                <li>You can inspect the current line and nearby source code using: <code>list</code></li>
            </ul>

            <p><code>gdb</code> is most valuable when the program's internal state is the problem. <code>strace</code> shows interactions with the operating system, while <code>gdb</code> shows what is happening inside the program itself.</p>

            <h2>Chosing the right tool</h2>

            <p>Different tools answer different questions</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Question</th>
                        <th>Command / useful tool</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>How do I use this command or function?</td>
                        <td><code>man</code></td>
                    </tr>
                    <tr>
                        <td>Did the compiler detect suspicious code?</td>
                        <td><code>gcc</code></td>
                    </tr>
                    <tr>
                        <td>Is the process running?</td>
                        <td><code>ps</code></td>
                    </tr>
                    <tr>
                        <td>Which process is using CPU or memory</td>
                        <td><code>top</code></td>
                    </tr>
                    <tr>
                        <td>What does the kernel know about this process?</td>
                        <td><code>/proc</code></td>
                    </tr>
                    <tr>
                        <td>Which system call is failing?</td>
                        <td><code>strace</code></td>
                    </tr>
                    <tr>
                        <td>Which files or sockets are open?</td>
                        <td><code>lsof</code></td>
                    </tr>
                    <tr>
                        <td>Where did the program crash?</td>
                        <td><code>gdb</code></td>
                    </tr>
                </tbody>
            </table>

            <p>These tools are often used together rather than independently. Suppose a service becomes unresponsive.</p>

            <ul>
                <li>First, you use <code>ps</code> to confirm that it is still running.</li>
                <li>Then you try <code>top</code> to check whether it is consuming CPU.</li>
                <li>You could inspect <code>/proc</code> to understand its state.</li>
                <li>Use <code>lsof</code> to examine its files and sockets.</li>
                <li>Finally try <code>strace</code> or <code>gdb</code> to investigate what the code is doing.</li>
            </ul>

            <p>The order matters more than the individual commands. The early steps are cheap and answer braod questions, so they often make the later steps unnecessary. Reaching for <code>gdb</code> first usually means examining a program in detail before knowing whether it was the right program to examine.</p>








            <hr />

            <h2>Review</h2>



            <ReviewQuiz
                quizImports={quizImports}
                subcategory="essential-system-tools"
            />
        </div>
    )
}

// Questions

// 1.) Which manual-page commands request documentation for the write system call and the open C library function, respectively?

// - man 7 write and man 1 fopen
// - man 3 write and man 2 fopen
// - man 2 write and man 5 fopen
// - man 1 write and man 3 fopen

// Answer: man 1 write and man 3 fopen
// description: Section 2 documents system calls and section 3 documents C library functions

// 2.) The sample program is waiting for terminal input. ps reports state S, and top shows nearly zero CPU usage. What best explains these observations?

// It is in interruptible sleep while waiting for input
// It is in uninterruptible sleep while continuously occupying a CPU
// It is a zombie waiting for its parent to collect status
// It was stopped by a debugger and cannot receive terminal input

// Answer: It is in interruptible sleep while waiting for input
// Description: State S denotes interruptible sleep. 

// 3.) While the sample program runs, /proc/PID/fd/3 points to output.txt. What correctly describes descriptor 3 and its lifecycle?

// Descriptor 3 is the file's persistent inode number; its kernel-generated /proc link remains after process exit
// Descriptor 3 indexes a memory mapping for output.txt that lsof decodes from the process's /proc/PID/maps entry
// Descriptor 3 is a system-wide handle shared by all processes that open output.txt, and it persists until reboot
// Descriptor 3 is a process-local handle; its kernel-generated /proc link vanishes when the process exits

// Answer:  Descriptor 3 is a process-local handle; its kernel-generated /proc link vanishes when the process exits
// Description: A file descriptor is a small integer interpreted through the process's own descriptor table. Linux dynamically exposes that table through /proc/PID/fd, and the process's /proc directory is removed after termination.

// 3.) A process appears as R in ps, consumes substantial CPU in top, but produces no new strace records for several seconds. What is the best explanation?

// It is computing in user space without making system calls
// It is a zombie whose unreaped exit status continues executing application instructions
// strace needs compiler debugging symbols before it can display system - call activity
// It is waiting in uninterruptible kernel I / O while remaining runnable on a CPU

// Answer: It is computing in user space without making system calls
// Description: User-space arithmetic and memory updates can consume CPU without requesting kernel services, so strace remains silent even while top reports high CPU usage.

// 4.) 