import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import KernelModeAndUserMode from '../../../assets/OperatingSystems/PrivilegeLevels/kernel mode and user mode.png'
import ProtectedBoundary from '../../../assets/OperatingSystems/PrivilegeLevels/protected boundary.png'
import CPUCheck from '../../../assets/OperatingSystems/PrivilegeLevels/cpu check.png'
import ProcessIsolation from '../../../assets/OperatingSystems/PrivilegeLevels/process isolation.png'
import Ring3ToRing0 from '../../../assets/OperatingSystems/PrivilegeLevels/ring 3 to ring 0.png'

export default function PrivilegeLevels() {
    const quizImports = {
        operatingSystems: () => import('../../../pages/quiz/database/OperatingSystemsQuestions.js')
    }

    const readingConfigurationFile = `// consider this program that reads a configuration file:
FILE *file = fopen("config.txt", "r");`

    const protectedMemory = `int *address = (int *)0x1;
printf("%d\n", *address);`

    return (
        <div className="container">
            <h1>Privilege Levels</h1>

            <p>A running program can execute millions of CPU instructions every second, but not every instruction should be available to every program. Imagine allowing a text editor, browser tab, or downloaded applicaiton to...</p>

            <ul>
                <li>read any location in physical memory.</li>
                <li>disable hardware interrupts</li>
                <li>modify memory mappings</li>
                <li>control storage device directly</li>
                <li>shut down the processor</li>
            </ul>

            <p>A small bug could crash the entire computer. A malicious program could read passwords from another application or take complete control of the the system. To prevent this, modern CPUs support different privilege levels.</p>

            <p>A <strong>privilege level</strong> determines which instructions and hardware resources the currently running code is allowed to access. The operating system uses these levels to separate ordinary applications from trusted kernel code.</p>

            <p>Let's learn how the user mode and kernel mode work, how the CPU enforces the privilege boundary, how applications request operations, and what happens when code violates the rules.</p>

            <p><img className="img-in-reading" src={KernelModeAndUserMode} alt="the privilege levels wth kernel mode and user mode" /></p>

            <h2>User mode and kernel mode</h2>

            <p>Although processors may support several privilege levels, operating system discussions usually focus on two:</p>

            <ul>
                <li><strong>User mode</strong> provides restricted execution for applications.</li>
                <li><strong>Kernel mode</strong> provides privileged execution for the OS.</li>
            </ul>

            <p>Most application code runs in user mode. The OS kernel runs in kernel mode.</p>

            <p>This separation creates a protection boundary between apps and the hardware.</p>

            <p><img className="img-in-reading" src={ProtectedBoundary} alt="layers of the user & kernel mode for privilege levels" /></p>

            <p>The protection boundary is not a software layer you can call into like a library. It is a line the processor itself watches. Applications cannot simply cross this boundary whenever they want. They must use controlled mechanisms provided by the OS.</p>

            <h2>User mode</h2>

            <p><strong>User mode</strong> is the restricted mode used by ordinary applications. A program running in user mode can perform normal calculations, call functions, manipulate its own memory, and execute most common CPU instructions. However, it cannot directly perform operations that could affect the entire system.</p>

            <p>For example, user-mode code normally cannot...</p>

            <ul>
                <li>access arbitrary physical memory.</li>
                <li>modify the OS's memory.</li>
                <li>configure hardware devices directly.</li>
                <li>change page tables.</li>
                <li>disable interrupts.</li>
                <li>execute privileged processor instructions.</li>
            </ul>

            <p>If a user-mode program attempts an illegal operation, the CPU does not simply continue. It detects the violation and transfers control to the OS. The OS may terminate the program or report an error.</p>

            <p>This is why a crashing application usually does not crash the entire computer. The failure is contained within the process.</p>

            <h2>Kernel mode</h2>

            <p>Kernel mode is the privileged execution mode used by the operating system kernel. Code running in kernel mode can access protected CPU instructions and system resources.</p>

            <p>The kernel needs this level of control because it is responsible for managing the machine. It must be able to...</p>

            <ul>
                <li>configure memory protection.</li>
                <li>communicate with hardware devices.</li>
                <li>manage running provesses.</li>
                <li>handle interrupts.</li>
                <li>control access to files and networks.</li>
                <li>switch the CPU between programs.</li>
            </ul>

            <p>Kernel mode provides power, but it also introduces risk. A bug in a normal application may crash one process. A bug in kernel code can corrupt system state, expose sensitive data, or crash the entire operating system. This is why the amount of code running with kernel privileges should be limited and carefully tested.</p>

            <h2>How the CPU enforces privilege</h2>

            <p>Privilege levels are not merely rules that applications are expected to follow. They are enforced by the processor.</p>

            <p>The CPU keeps track of the privilege level of the code currently executing. Before running a protected instruction or accessing protected memory, it checks whether the current level has permission. Conceptullay, the CPU performs a check like this:</p>

            <p><img className="img-in-reading" src={CPUCheck} alt="what happens when a program requests an operation and the CPU checks if there is a sufficient enough privilege level" /></p>

            <p>The check happens on every attempt, and the program has no say in the outcome. This hardware enforcement is <em>essential</em>. If privilege restrictions were implemented only as software conventions, a malicious program could simply ignore them.</p>

            <h2>Privileged instructions</h2>

            <p>Some CPU instructions are classified as <strong>privileged instructions</strong>. Only trusted code running at an appropriate privilege level can execute them. Examples include instructions that...</p>

            <ul>
                <li>change memory-management configuration</li>
                <li>control interrupts</li>
                <li>access certain processor control registers</li>
                <li>halt or reconfigure the CPU</li>
                <li>manage low-level hardware state</li>
            </ul>

            <p>The exact instructions depend on the processor architecture. An application rarely needs to know their names. The important point is that the CPU prevents ordinary programs from using them directly.</p>

            <p>Suppose a user program attempts to disable interrupts. If it succeeded, the OS might stop receiving timer events, device notifications, or other critical signals. The processor therefore rejects the instruction when it is executed in user mode.</p>

            <h2>Memory protection</h2>

            <p>Privilege levels also help protect memory. The OS marks different memory regions with permissions such as user-readable, user-writeable, executable, and kernel-only. When a program accesses memory, the CPU checks both the address and the current privilege level. A user process may be allowed to access its own code, stack, and heap, but not the kernel's memory. </p>

            <ul>
                <li>Application code is user-accessible</li>
                <li>Application data is user-accessible</li>
                <li>Stack and heap is user-accessible</li>
                <li>knernel memory is kernel-only</li>
            </ul>

            <p>All four regions belong to the same address space. Kernel memory is not stored somewhere unreachable. Its addresses sit alongside the others and carry a permission the process cannot satisfy. If the application attempts to access a kernel-only address, the processor raises a <strong>fault</strong>.</p>

            <p>This hardware protection prevents applications from directly reading or modifying sensitive operating-system data.</p>

            <h2>Why applications need kernel help</h2>

            <p>Apps still need to perform operations that require privileged access. For example, a program may need to...</p>

            <ul>
                <li>read a file</li>
                <li>send network data</li>
                <li>create another process</li>
                <li>request additional memory</li>
                <li>access the current time</li>
                <li>display output</li>
            </ul>

            <p>The application cannot perform the underlying hardware operations directly. Instead, it asks the OS to perform the operation on its behalf. The basic flow is:</p>


            <ol>
                <li>The app is running in user mode.</li>
                <li>It requests an operating-system service.</li>
                <li>The CPU enters kernel mode.</li>
                <li>The kernel validates and performs the operation.</li>
                <li>The CPU returns to user mode.</li>
            </ol>

            <p>Steps 3 and 5 are the mode changes, and they come in a pair. Every entry into the kernel has a matching return, so the elevated privilege lasts only for the duration of the request.</p>

            <p>This transition is controlled. The application cannot choose an arbitrary location inside the kernel and begin executing privileged code. It can only enter through predefined OS entry points.</p>

            <p>These entry points will become clear when we cover system calls down the road.</p>

            <h2>A file-reading example</h2>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {readingConfigurationFile}
                </SyntaxHighlighter>
            </div>

            <p>The program runs in user mode. It cannot directly locate disk blocks or send commands to the storage controller. Rather, the program requests file access through the operating system. The OS then checks whether...</p>

            <ul>
                <li>the file exist.</li>
                <li>the process has permission to read it.</li>
                <li>the path is valid.</li>
                <li>the requested operation is allowed.</li>
            </ul>

            <p>If the request is valid, the kernel communicates with the file system and storage device, then returns the result to the application. The application receives access to the file without gaining direct control over the disk.</p>

            <blockquote>
                <p>The main benefit of the privilege boundary allows applications to use protected resources without receiving unrestricted control over them.</p>
            </blockquote>

            <h2>Protection between applications</h2>

            <p>Privilege levels protect the kernel, but application isolation also depends on memory mappings configured by the operating system.</p>

            <p>Suppose two apps are running. We have <code>Process A</code> is a code editor while <code>Process B</code> is a password manager. Both run in user mode.</p>

            <p>User mode alone does not distinguish one app from another. The OS creates separate memory mappings for each process. When <code>Process A</code> is running, the CPU uses <code>Process A</code>'s memory mappings. When <code>Process B</code> runs, it uses <code>Process B</code>'s mappings. As a result, <code>Process A</code> cannot normally acess <code>Process B</code>'s private memory, even though both run at the same privilege level.</p>

            <p>This protection comes from three mechanisms working together, and no single one of them is enough:</p>

            <p><img className="img-in-reading" src={ProcessIsolation} alt="the circumstances in which process isolation occurs" /></p>

            <p>Privilege levels alone would leave the code editor and the password manager equally free to read each other, since both run in user mode. The separate memory mappings are what keep them aprat, and the access rules decide what each may read through the kernel.</p>

            <h2>CPU protection rings</h2>

            <p>Some processor architectures support more than two privilege levels. For example, the x86 architecture defines four privilege rings, but mainstream OSs use only the two at the extremes:</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Ring</th>
                        <th>Privilege</th>
                        <th>Typical use</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Ring 0</td>
                        <td>Most privileged</td>
                        <td>Kernel mode</td>
                    </tr>
                    <tr>
                        <td>Ring 1</td>
                        <td>-</td>
                        <td>Normally unused</td>
                    </tr>
                    <tr>
                        <td>Ring 2</td>
                        <td>-</td>
                        <td>Normally unused</td>
                    </tr>
                    <tr>
                        <td>Ring 3</td>
                        <td>Least privileged</td>
                        <td>User mode</td>
                    </tr>
                </tbody>
            </table>

            <p>Rings 1 and 2 exist in the hardware and are usually not used by mainstream operating systems for normal application execution, which is why two levels are enough for almost every discussion.</p>

            <p>Other architectures use different terminology. For example, ARM processors define exception levels rather than x86-style rings. The names differ, but the core idea remains the same: trusted system code executes with more privileges than ordinary applications.</p>


            <p><img className="img-in-reading" src={Ring3ToRing0} alt="what ring 3 cannot do, and the three ways into ring 0" /></p>


            <h2>Is the root user in kernel mode?</h2>

            <p>Nope!</p>

            <p>This is a common misconception. A program launched by the root user still normally executes in user mode. The root user has broad permissioins granted by the OS, but the process is still restricted by the CPU's privilege level.</p>

            <p>For example, a root-owned application cannot directly modify processor control registers using arbitrary user-space instructions. It must still request privileged operations through the kernel.</p>

            <p>The two different ideas are...</p>

            <ul>
                <li><strong>User ideantity</strong> determines what the operating system allows a process to do.</li>
                <li><strong>CPU privilege level</strong> determines which instructions and memory regions the CPU allows.</li>
            </ul>

            <h2>Privilege and performance</h2>

            <p>Moving between user mode and kernel mode requires additional work compared with an ordinary function call. The processor must transfer control safely, switch execution context, and later return to the application.</p>

            <p>The kernel must also validate the request because user-space data cannot be trusted blindly. This does not mean kernel transitions should always be avoided. Applications need them to interact with files, networks, devices, and other protected resources. However, system software often tries to reduce unnecessary transitions by buffering work or processing multiple operations together.</p>

            <p>For example, writing one byte at a time may require many operating system requests, while writing a larger buffer can reduce the number of transitions.</p>

            <blockquote>
                <p>More on these trade-offs when studying system calls and I/O.</p>
            </blockquote>

            <h2>When Programs break the rules</h2>

            <p>Suppose a program attempts to access protected memory:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {protectedMemory}
                </SyntaxHighlighter>
            </div>

            <p>The address does not refer to valid memory owned by the process. When the CPU attempts the access, it detects that the operation is not allowed and raises a fault. The OS handles the fault and usually terminates the process.</p>

            <p>On Linux, the program may report a <strong>Segmentation fault</strong>. The important sequence is:</p>

            <ol>
                <li>The program performs an invalid access.</li>
                <li>The CPU detects a protection violation.</li>
                <li>Control transfers to the kernel.</li>
                <li>The kernel handles the fault.</li>
                <li>The program is usually terminated.</li>
            </ol>

            <p>The work is split between two parties. The CPU detects the violation while the OS decides how to respond.</p>

            <h2>Why the boundary matters for backend work</h2>

            <p>Privilege levels may appear to be a low-level hardware topic, but they affect everyday backend systems. Whenever a service reads a file, opens a socket, creates a thread, or allocates memory, it crosses operating-system boundaries in some form. Understanding privilege levels helps explain...</p>

            <ul>
                <li>Why system calls have overhead</li>
                <li>Why invalid memory access crashes a process</li>
                <li>why containers still share the host kernel</li>
                <li>why kernel bugs are more dangerous than application bugs</li>
                <li>why drivers and kernel modules require careful security controls</li>
                <li>why applications cannot directly access hardware</li>
            </ul>

            <p>It also provides the foundation for understanding system calls, interrupts, process isolation, and virtual memory.</p>

            <h2>Mental model</h2>

            <p>Think of user mode as a protected workspace. Applications can calculate, manipulate their own data, and execute normal instructions inside that workspace. When they need access to a protected resource, they must ask the kernel.</p>

            <p>The kernel acts as a trusted gatekeeper. It receives the application request, validates the permissions and arguments, accesses the protected resource on the application's behalf, and returns a controlled result.</p>

            <p>The app receives the service it needs without gaining full control over the machine.</p>

            <hr />

            <h2>Review</h2>

            <p>Modern processors support privilege levels to prevent ordinary applications from controlling the enrire computer.</p>

            <p>Apps normally run in user mode, where they can execute common instructions but cannot directly access protected memory, hardware, or privileged CPU operations.</p>

            <p>The operating-system kernel runs in kernel mode, where it has the authority required to manage memory, processes, devices, and other system resources.</p>

            <p>The CPU enforces this separation in hardware. When an application needs a privileged operation, it must require help from the operating system through a controlled transition.</p>

            <blockquote>
                <p>Privilege levels allow applications to use the computer without giving them unrestricted control over it.</p>
            </blockquote>

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="privilege-levels"
            />
        </div>
    )
}