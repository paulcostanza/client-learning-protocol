import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import RunningAnApplication from '../../../assets/OperatingSystems/RunningAProgram/running an application.png'
import ProcessMemoryLayout from '../../../assets/OperatingSystems/RunningAProgram/process memory layout.png'
import RunningProcessForAnApp from '../../../assets/OperatingSystems/RunningAProgram/running process for an app.png'
import KernelLoading from '../../../assets/OperatingSystems/RunningAProgram/kernel loading.png'

export default function RunningAProgram() {
    const quizImports = {
        operatingSystems: () => import('../../../pages/quiz/database/OperatingSystemsQuestions.js')
    }

    const gitStatus = 'git status'

    const gitStatusExplicitPath = `/usr/bin/git status`

    const helloWorld = `#include <stdio.h>

int main(void) {
    printf("Hello, world!\\n");
    return 0;
}`

    const runJava = `java -jar server.jar`

    return (
        <div className="container">
            <h1>Running A Program</h1>

            <p>When you double click on an application or run a command like <code>./app</code> in a terminal, it may appear that the program starts immediately. But behind the scenes, the operating system performs several steps before the program can even execute. It locates the program, creates a process, prepares memory, loads the required code, and gives the process time on the CPU.</p>

            <h2>Program vs Process</h2>

            <p>A <strong>program</strong> is a file containing instructions and data. It is passive, as a program stored on disk is not currently doing anything.</p>

            <p>A <strong>process</strong> is a running instance of that program. For example, Google Chrome may be installed once on your computer, but opening multiple Chrome windows can create several processes.</p>

            <p>One file on disk can be started repeatedly, and each start produces a separate process with its own memory and its own <em>process id</em>.</p>

            <p>A program is the executable code. A process is that code being executed with memory, CPU state, and other resources assigned to it.</p>

            <h2>High-level rundown</h2>

            <p>Running a program involves the following stages:</p>

            <ol>
                <li>A command or click asks for the program.</li>
                <li>The operating system locates it.</li>
                <li>A process is created.</li>
                <li>Its memory is prepared.</li>
                <li>Code and dependencies are loaded.</li>
                <li>Instructions start executing.</li>
                <li>The program interacts with the operating system.</li>
                <li>It terminates and its resources are released.</li>
            </ol>

            <p><img className="img-in-reading" src={RunningAnApplication} alt="What running an app looks like from the OS perspective" /></p>

            <p>The first five stages are setup work done by the operating system before a single line of your code runs. The last three are the program's actual lifetime.</p>

            <h3>Program launch request</h3>

            <p>A program can be started in several ways. You might enter a command in a terminal, double-click an application icon, launch a service, or even start a prgram from another program. In each case, some existing program makes a request to the OS.</p>

            <p>In a terminal, that existing program is usually the <strong>shell</strong>, something like Bash, Zsh, or PowerShell. The shell reads the command and determines which program should be started. For example: </p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {gitStatus}
                </SyntaxHighlighter>
            </div>

            <p>The shell must find the executable associated with <code>git</code>. If you provide an explicit path such as the next example, then the location is already known:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {gitStatusExplicitPath}
                </SyntaxHighlighter>
            </div>

            <p>Otherwise, the shell searches through a configured list of directories until it finds a matching executable.</p>

            <h3>Process creation by the operating system</h3>

            <p>After locating the program, the OS creates a new process to run it. The OS assigns the process an identifier, commonly called a <strong>process ID</strong>, or <strong>PID</strong>. It also creates internal information needed to manage the process, including its current state, security permissions, memory information and open resources.</p>

            <p>The exact mechanism depends on the OS. On Unix-like systems, a shell commonly creates a child process and then replaces the child's current program with the requested program. On Windows, process creation is usually performed through a single process-creation operation.</p>

            <p>The implementation differs, but the result is similar: the OS creates an execution environment for the new program.</p>

            <h3>Executable examination</h3>

            <p>Before running the program, the OS examines its executable file. An executable is not simply a raw sequence of instructions. It contains structured information describing how the program should be loaded. This info can include:</p>

            <ul>
                <li>the machine architecture the program was built for</li>
                <li>the location of executable instructions</li>
                <li>the location of global data</li>
                <li>the program's starting point</li>
                <li>the libraries it requires</li>
                <li>the permissions of different regions</li>
            </ul>

            <p>For example, executables on Linux commonly use the ELF format, while Windows programs commonly use the PE format. The OS verifies that the executable is valid and compatible with the machine. A program compiled for a different processor architecture may not run unless an emulator or compatibility layer is available.</p>

            <h3>Process memory preparation</h3>

            <p>Every running process needs memory. The OS prepares an address space for the process and organizes it into logical regions. A simplified process memory layout looks like this, with the highest addresses at the top:</p>

            <p><img className="img-in-reading" src={ProcessMemoryLayout} alt="How memory is laid out once an applciation starts up" /></p>

            <p>The regions are stacked rather than connected, because this is a map of an address range, not a sequence of steps. The free space in the middle matters: the stack grows downward into it and the heap grows upward, so both can expand without a fixed size decided in advance.</p>

            <ul>
                <li>The <strong>code region</strong> contains the program's machine instructions.</li>
                <li>The <strong>data region</strong> stores global and static variables.</li>
                <li>The <strong>heap</strong> is used for memory allocated while the program is running.</li>
                <li>The <strong>stack</strong> stores function-call information, local variables, and temporary execution data.</li>
            </ul>

            <p>At this stage, it is enough to understand that the OS gives each process an organized memory environment. Things like virtual memory and memory allocation will be covered later.</p>

            <h3>Loading program code and libraries</h3>

            <p>The OS makes the program's instructions available in memory. This does not always mean that the entire executable is copied into physical memory immediately. Modern OSs often load parts of a program only when they are first needed.</p>

            <p>Many programs also depend on shared libraries. For example, a C program may depend on a standard library that provides functions such as <code>printf</code>, while a graphical application may depend on libraries for windows, fonts, and user input. Instead of including a separate copy of every library inside every program, applications can refer to shared libraries installed on the system.</p>

            <p>A component called the <strong>dynamic linker</strong>, or <strong>loader</strong>, helps locate these libraries and connect the program's references to the correct library code. For now, the key idea is that the program's own code may not be enough. Its required libraries must also be prepared before execution can continue normally.</p>

            <h3>Program runtime initialization</h3>

            <p>Many programs execute inside a language runtime. A Java program runs inside the Java Virtual Machine, a python program runs through the python interpreter, JavaScript may run inside Node.js or a browser engine. These runtimes perform additional setup before the application's own logic begins. Example, they may initialize memory management, load modules, create background threads, parse configuration, or prepare garbage collection.</p>

            <p>Even a native C or C++ program usually performs some startup work before its <code>main</code> function is called.</p>

            <ol>
                <li>The OS starts the executable.</li>
                <li>The runtime and libraries initialize.</li>
                <li>The application entry point begins.</li>
            </ol>

            <p>You would never write or see the initilization of the runtime or libraries. For a Java service it loads the virtual machine and its classes, and for a C program it is smaller but still present. This is why <code>main</code> is usually not the first instruction executed by the process. It is the application-level entry point <em>after</em> the required startup code has finished.</p>

            <h3>Process readiness</h3>

            <p>Once the process is prepared, it becomes eligible to execute. However, the CPU may already be busy running other processes.</p>

            <p>The OS's scheduler decides when the new process receives CPU time. When selected, the CPU begins executing the program's instructions from its entry point. The process may run for a short time, pause, and continue later. These switches happen quickly, allowing many programs to make progress even when the computer has fewer CPU cores than active processes.</p>

            <h3>Operating-System service requests</h3>

            <p>Once the app starts running, it can perform normal computations directly on the CPU. For example, it can add numbers, compare values, call functions, and manipulate data already available in its memory. However, some operations require help from the OS.</p>

            <p>A program needs the OS when it wants to perform actions such as reading a file, sending data over a network, displaying output, creating another process, or requesting additional memory. The app makes a controlled request to the OS, commonly through a <strong>system call</strong>.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {helloWorld}
                </SyntaxHighlighter>
            </div>

            <p>The <code>printf</code> function formats the text in user space. Eventually, the runtime asks the OS to write the output to the terminal. The simplified flow is:</p>

            <ol>
                <li>The app calls <code>printf</code></li>
                <li>The standard library formats the text</li>
                <li>It issues a <code>write</code> system call</li>
                <li>The kernel passes the data to the terminal</li>
                <li>The text appears on screen</li>
            </ol>

            <p>The first two steps run inside your process, where the program is free to do as it likes. The system call is the point where control moves to the kernel, and everything after it happens on the OS's terms.</p>

            <blockquote>
                <p>For now, remember that programs use system calls whenever they need privileged operating system services.</p>
            </blockquote>

            <h3>Program execution until termination</h3>

            <p>A process continues running until it finishes or is stopped. It may terminate because it completed successfully, encountered an error, crashed, or was stopped by another process or the user. However the program ends, it usually returns an <strong>exit status</strong>. The parent process can then inspect that status. For example, in many shells you can view the previous command's exit status using: <code>echo $?</code>.</p>

            <p><img className="img-in-reading" src={RunningProcessForAnApp} alt="How the run process for an app looks" /></p>

            <h2>Compiled and interpreted programs</h2>

            <p>Not every program is started in exactly the same way. A compiled native program can often be executed directly: <code>./app</code>, while a script is commonly passed to an interpreter like: <code>python app.py</code>. In the second example, the operating system directly starts the python interpreter. The interpreter then reads and executes the contents of <code>app.py</code></p>

            <table>
                <thead>
                    <th>Native program</th>
                    <th>Interpreted program</th>
                </thead>
                <tbody>
                    <tr>
                        <td>The executable contains machine code</td>
                        <td>The source is read by an interpreter</td>
                    </tr>
                    <tr>
                        <td>The OS starts the program directly</td>
                        <td>The OS starts the interpreter</td>
                    </tr>
                    <tr>
                        <td>Ex: compiled C program</td>
                        <td>Ex: Python script</td>
                    </tr>
                </tbody>
            </table>

            <p>And something like Java is a little different and has its own variation. When you call <code>java Main</code> the OS starts the Java Virtual Machine, and the JVM loads and executes Java bytecode.</p>

            <p>No matter the difference, all of thesae eventually become operating-system processes.</p>

            <p><img className="img-in-reading" src={KernelLoading} alt="How the kernel loads C, Python, and Java" /></p>

            <p>Let's do an example and run a Java backend application:</p>

            <div className="">
                <SyntaxHighlighter language="terminal" style={tomorrow} className="code-snippet">
                    {runJava}
                </SyntaxHighlighter>
            </div>

            <ol>
                <li>The shell first locates the <code>java</code> executable.</li>
                <li>The OS creates a new process and prepares memory for it. The Java Virtual Machine and its required libraries are loaded.</li>
                <li>The JVM initializes runtime, loads the classes inside <code>server.jar</code>, and eventually invokes the app's entry point.</li>
                <li>The backend application may then open a network socket, start worker threads, read configuration files, and begin accepting requests.</li>
            </ol>

            <p>From the OS's perspective, the Java app is a process using CPU time, memory, files, threads, and network resources.</p>

            <h3>Quick exercise</h3>

            <p>Pull up a terminal and run a long-lived command such as <code>sleep 60</code>. Open another terminal and search for the process with <code>ps -ef | grep sleep</code>. You should see the running <code>sleep</code> process and its process ID. You can stop it before the 60 seconds complete using <code>kill &gt;PID&lt;</code>.</p>

            <p>This small exercise really shows the complete lifecycle: a program is located, turned into a process, assigned a process ID, executed, and eventually terminated.</p>

            <hr />

            <h2>Review</h2>

            <ul>
                <li>When you run a program, the OS locates its executable, creates a process, prepares its memory, loads the required code and libraries, and schedules it for execution.</li>
                <li>The program then performs calculations directly and asks the OS for services such as file access, networking, and additional memory.</li>
                <li>When the program finishes, the OS records its exit status and releases its resources.</li>
                <li>Running a program means transforming passive code stored on disk into an active process managed by the OS.</li>
            </ul>

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="running-a-program"
            />
        </div>
    )
}