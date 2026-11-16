import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function SettingUpYourEnvironment() {
    const quizImports = {
        operatingSystems: () => import('../../../pages/quiz/database/OperatingSystemsQuestions.js')
    }

    const updatePackageList = `sudo apt update`

    const installTools = `sudo apt install -y build-essential gdb git strace ltrace procps lsof man-db manpages-dev`

    const setupDir = `mkdir -p ~/clp-os
cd ~/clp-os`

    const createMultipleDir = `mkdir programs exercises projects`

    const setup = `clp-os/
├── exercises/
├── programs/ 
└── projects/`

    const helloC = `#include <stdio.h>

int main(void) {
    printf("Your OS course environment is ready!\\n");
    return 0;
}`

    const compileC = `gcc -Wall -Wextra hello.c -o hello`

    const checkTools = `gcc --version
gdb --version
strace --version
git --version`

    const checkPackages = `sudo apt update
sudo apt install strace`

    const checkDir = `pwd
ls`

    return (
        <div className="container">
            <h1>Setting Up Your Environment</h1>

            <p>Operating system concepts become much easier to understand when you can observe them on a real system. Let's set up an environment for you so you can compile small programs, inspect running processes, trace system activity, explore memory usage, and experiement with files, threads, and network connections.</p>

            <p>For consistency, we practice in Linux. You do not need to replace your current operating system, as there are ways to work around this.</p>

            <blockquote>
                <p>Why Linux?</p>
            </blockquote>

            <p>Linux provides direct access to the tools and interfaces commonly used to study OS. It allows us to inspect running processes through <code>/proc</code>, trace system calls with <code>strace</code>, compile C programs with GCC, examine open files, and work with the same command-line tools commonly found on backend servers.</p>

            <p>All of the concepts we will go through apply to other OSs as well. Processes, threads, scheduling, virtual memory, file systems, and synchronization are not exclusive to Linux. However, their commands and internal implementation differ. Using one environment prevents every practical exercise from becoming a separate tutorial for Linux, Windows, and macOS.</p>

            <h2>Choose your environment</h2>

            <p>The recommended setup depends on your current OS.</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Your system</th>
                        <th>Recommended environment</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Linux</td>
                        <td>Use your existing Linux installation</td>
                    </tr>
                    <tr>
                        <td>Windows</td>
                        <td>Install Ubuntu using WSL 2</td>
                    </tr>
                    <tr>
                        <td>macOS</td>
                        <td>Use an Ubuntu virtual machine</td>
                    </tr>
                    <tr>
                        <td>Browser-only device</td>
                        <td>Use a cloud-based Linux environment</td>
                    </tr>
                </tbody>
            </table>

            <p>Native Linux provides the most complete experience.</p>

            <p> WSL 2 is the recommended choide for Windows because it lets you run a Linux environment directly alongside Windows. Microsoft supports installing it with a single <code>wsl --install</code> command, and new installations use WSL 2 by default.</p>

            <p>macOS includes a Unix-style terminal and can run many of the basic examples. However, tools and interfaces such as <code>strace</code>, Linux <code>/proc</code>, namespaces, and cgroups are Linux-specific. For our purposes, a Linux virtual machine provides the most consistent experience.</p>

            <p>Once you have Ubuntu or another Debian-based Linux distribution, open a terminal and update the package list with:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {updatePackageList}
                </SyntaxHighlighter>
            </div>

            <p>You then need to install the tools to follow along with the course:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {installTools}
                </SyntaxHighlighter>
            </div>

            <p>All of these tools give you access to the following commands:</p>

            <table className='html-table'>
                <thead>
                    <th>Tool</th>
                    <th>Purpose</th>
                </thead>
                <tbody>
                    <tr>
                        <td><code>gcc</code></td>
                        <td>Compiles C programs</td>
                    </tr>
                    <tr>
                        <td><code>make</code></td>
                        <td>Automates program builds</td>
                    </tr>
                    <tr>
                        <td><code>gbd</code></td>
                        <td>Debugs running programs</td>
                    </tr>
                    <tr>
                        <td><code>strace</code></td>
                        <td>Trace system calls</td>
                    </tr>
                    <tr>
                        <td><code>ltrace</code></td>
                        <td>Trace library calls</td>
                    </tr>
                    <tr>
                        <td><code>ps</code></td>
                        <td>Displays running processes</td>
                    </tr>
                    <tr>
                        <td><code>lsof</code></td>
                        <td>Displays open files and sockets</td>
                    </tr>
                    <tr>
                        <td><code>man</code></td>
                        <td>Opens command and programming documentation</td>
                    </tr>
                    <tr>
                        <td><code>git</code></td>
                        <td>Downloads and manages course code</td>
                    </tr>
                </tbody>
            </table>

            <blockquote>
                <p>Don't worry about memorizing everything or even fully understanding all of the commands right now. We will go through everything eventually!</p>
            </blockquote>

            <h2>Creating a workspace</h2>

            <p>It would really help if you keep everything in one spot in a dedicated directory. Run:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {setupDir}
                </SyntaxHighlighter>
            </div>

            <p>The <code>~</code> symbol represents your home directory. You can create separate directories as you make progress with:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {createMultipleDir}
                </SyntaxHighlighter>
            </div>

            <p>Your workspace should now look like this:</p>

            <div className="">
                <SyntaxHighlighter language="terminal" style={tomorrow} className="code-snippet">
                    {setup}
                </SyntaxHighlighter>
            </div>

            <p>You can certainly use any code editor you prefer. The only requirement is that you can creat files inside this directory and run commands from the Linux terminal.</p>

            <h3>Verify the setup</h3>

            <p>Let's check and confirm that the compiler and terminal are working correctly. Create a file name <code>hello.c</code>:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {helloC}
                </SyntaxHighlighter>
            </div>

            <p>Save the file inside your couse workspace and compile it:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {compileC}
                </SyntaxHighlighter>
            </div>

            <p>The <code>gcc</code> command compiles the source file and creates an executable named <code>hello</code>. In the terminal you can run it with <code>./hello</code> and you should see the text: <code>Your OS course environment is ready!</code></p>

            <p>The prefix <code>./</code> tells the shell to run the executable named <code>hello</code> from the current directory.</p>

            <p>If everything worked then congrats! You have just completed the basic program lifecycle.</p>

            <ol>
                <li><code>hello.c</code> is source code</li>
                <li><code>gcc</code> compiles it</li>
                <li><code>hello</code> is the resulting executable file</li>
                <li><code>./hello</code> is a running process</li>
            </ol>

            <p>While the first three are files sitting on disk, only the last one is alive, holding memory and consuming CPU time.</p>

            <h2>Learn about your environment</h2>

            <p>Run the command <code>uname -a</code> to display the basic info about your operating system and kernel.</p>

            <p>Then run <code>uname -m</code> to check your processor architecture. You may see a result like <code>x86_64</code> or <code>aarch64</code>.</p>

            <p>Confirm you have the tools needed for this course by running the following:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {checkTools}
                </SyntaxHighlighter>
            </div>

            <p>The exact version numbers do not matter. Each command should run without reporting the program was not found.</p>

            <p>You can also confirm your current user with <code>whoami</code> (prints your Linux username) and the current directory with <code>pwd</code> (prints the path of your current directory). </p>

            <h2>Terminal commands 101</h2>

            <p>Commands in this course will usually appear like this: <code>ps -ef</code>. Only type the command itself. Do not include any prompt characters that your terminal may display before it.</p>

            <p>Linux paths are commands are case-sensitive. For example, <code>Programs</code>, <code>programs</code>, and <code>PROGRAMS</code> are treated as different names.</p>

            <p>Here are some very common symbols you will see quite frequently:</p>

            <table className='html-table'>
                <thead>
                    <th>Symbol</th>
                    <th>Meaning</th>
                </thead>
                <tbody>
                    <tr>
                        <td><code>~</code></td>
                        <td>Your home directory</td>
                    </tr>
                    <tr>
                        <td><code>.</code></td>
                        <td>The current directory</td>
                    </tr>
                    <tr>
                        <td><code>..</code></td>
                        <td>Parent directory</td>
                    </tr>
                    <tr>
                        <td><code>/</code></td>
                        <td>Root directory or a path separator</td>
                    </tr>
                    <tr>
                        <td><code>*</code></td>
                        <td>Matches multiple file names</td>
                    </tr>
                    <tr>
                        <td><code>&gt;</code></td>
                        <td>Redirects command output to a file</td>
                    </tr>
                    <tr>
                        <td><code>|</code></td>
                        <td>Sends one command's output to another command</td>
                    </tr>
                </tbody>
            </table>

            <p>Of course you do not need to memorize all of them right now. The relevant commands will be explained when they are first used.</p>

            <h3>Use <code>sudo</code> safely</h3>

            <p>Some installation commands begin with <code>sudo</code>. <code>sudo</code> runs a command with <em>administrative privileges</em>. It is needed when installing system packages or changing protected configurations.</p>

            <p>Most course programs should run as your normal user. <em>Do not</em> add <code>sudo</code> to a command simply because it fails. First understand why the operation needs additional permissions. Running experimental programs with administrative privileges can allow a bug to modify files or settings across the entire system.</p>

            <blockquote>
                <p>A good rule is to use <code>sudo</code> for environment setup, but run your own programs as a normal user.</p>
            </blockquote>

            <h3>Stop a running program</h3>

            <p>Sometimes you will have a program continually run until you manually stop it. To interrupt the program currently attached to your terminal, you need to press <code>Ctrl + C</code> on the keyboard. This does not close the terminal, but rather it sends an interrupt request to the running process.</p>

            <p>To leave a terminal session, run <code>exit</code>.</p>

            <h3>When something is not working</h3>

            <p>First confirm that you are using the expected environment with <code>uname -s</code>. If you are following along, the output should be <code>Linux</code>. If a command is missing, update the package list and install the relevant package again. For example:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {checkPackages}
                </SyntaxHighlighter>
            </div>

            <p>If a compiled program cannot be found, make sure you are in the current directory:</p>

            <div className="">
                <SyntaxHighlighter language="bash" style={tomorrow} className="code-snippet">
                    {checkDir}
                </SyntaxHighlighter>
            </div>

            <p>And if the executable exists but does not run when you type its name, make sure you are including <code>./</code> as a prefix!</p>

            <blockquote>
                <p>When debugging an environmental problem, read the complete error message. It usually identifies whether the problem is a missing file, missing command, incorrect permission, or invalid argument.</p>
            </blockquote>

            <hr />

            <h2>Review</h2>

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="setting-up-your-environment"
            />
        </div>
    )
}