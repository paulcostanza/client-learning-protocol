import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import OSOverview from '../../../assets/OperatingSystems/WhatIsAnOperatingSystem/os overview.png'
import AppsSharingResources from '../../../assets/OperatingSystems/WhatIsAnOperatingSystem/apps sharing resources.png'
import OSJobs from '../../../assets/OperatingSystems/WhatIsAnOperatingSystem/os jobs.png'
import KernelInTheOS from '../../../assets/OperatingSystems/WhatIsAnOperatingSystem/kernel in the OS.png'

export default function WhatIsAnOperatingSystem() {
    const quizImports = {
        operatingSystems: () => import('../../../pages/quiz/database/OperatingSystemsQuestions.js')
    }

    return (
        <div className="container">
            <h1>What is an Operating System?</h1>

            <p>When you open a browser, run a program, save a file, or connect to the internet, your application needs to use the computer's hardware. It needs processor time to execute instructions, memory to store data, storage to save files, and network devices to communicate with other computers. However, applications do not usually control these resources directly. They interact with the operating system, which will manage the hardware on their behalf.</p>

            <p>An <strong>operating system</strong> is system software that sits between applications and computer hardware.</p>

            <p><img className="img-in-reading" src={OSOverview} alt="how doing basic sh!t on your computer interacts with the OS" /></p>

            <p>Applications <em>never</em> reach down to the hardware on their own. A request for processor time, memory, a file, or a network connection passes through the operating system, which decides how it is carried out and whether it is even allowed.</p>

            <blockquote>
                <p>Operating systems include Linux, Windows, maxOS, Android, and iOS.</p>
            </blockquote>

            <p>Even though these systems are designed for different devices, they all solve the same fundamental problem: make the heardware easy and safe for applications to use.</p>

            <h2>Why do we need an OS?</h2>

            <p>Let's say you want to build a program that saves text to a file. Without an operating system, you would need to not only program the application, but also program...</p>

            <ul>
                <li>to match the exact storage device</li>
                <li>find unused locations within the storage device</li>
                <li>write data using hardware-specific instructions</li>
                <li>remember where you put the data</li>
                <li>prevent other programs from overwriting it</li>
                <li>want a different storage device? Got to program for that</li>
                <li>need to read the keyboard inputs</li>
                <li>displaying something onto the screen</li>
                <li>sending the data over a network</li>
            </ul>

            <p>The OS provides abstractions and hides these hardware-specific details, giving applications a much simpler interface. Instead of controlling everything directly, an application can ask the OS to create or update a file since the OS handles the underlying hardware operations.</p>

            <p>This makes applications easier to build and allows the same application to work across many computers running the same OS.</p>

            <blockquote>
                <ul>
                    <li>Operating system = OS</li>
                    <li>Application = program = app</li>
                </ul>
            </blockquote>

            <h2>Operating system as an abstraction layer</h2>

            <p>As said before, one of the operating system's main responsibilities is to provide simple abstractions over complex hardware. An <strong>abstraction</strong> presents a resource in a form that is easier for applications to understand and use. For example, storage hardware works with physical blocks and device-specific commands. However, the OS presents it to applications using files and directories. Some abstractions include: </p>

            <table>
                <thead>
                    <th>Hardware resource</th>
                    <th>OS abstraction</th>
                </thead>
                <tbody>
                    <tr>
                        <td>Processor</td>
                        <td>Running programs</td>
                    </tr>
                    <tr>
                        <td>Physical memory</td>
                        <td>Application memory</td>
                    </tr>
                    <tr>
                        <td>Storage device</td>
                        <td>Files and directories</td>
                    </tr>
                    <tr>
                        <td>Network device</td>
                        <td>Network connections</td>
                    </tr>
                    <tr>
                        <td>Display and keyboard</td>
                        <td>Input and output interfaces</td>
                    </tr>
                </tbody>
            </table>

            <blockquote>
                <p>Some abstractions are so good that you don't even realize they are abstractions!</p>
            </blockquote>

            <p>These abstractions allow us to focus on application logic instead of hardware implementation details. You can read a configuration file without knowing which physical disk contains it, or a web server can send a response without knowing how the network card transmits individual signals. You can thank the OS for that!</p>

            <h2>Operating system as a resource manager</h2>

            <p>Computers have limited resources. It may have a small number of processor cores, a fixed amount of memory, limited storage space, and a finite amount of network capacity. But at the same time, many applications can be run all at once. You can be browsing the web, playing music on a music player, while coding in an IDE. All of them need access to the same hardware.</p>

            <p>The operating system decides how these resources are shared. Every program sends its requests to the same place, and the operating system hands out the limited hardware underneath:</p>

            <p><img className="img-in-reading" src={AppsSharingResources} alt="Apps on your computer all share the same resources" /></p>

            <p>No app talks to another one directly. Programs compete for the same cores, memory, and disk. But they negotiate only with the OS in the middle. It determines which program receives processor time, how much memory each program can use, where files are stored, and which apps can access a particular device.</p>

            <p>Without this coordination, programs could interfere with one another. One app might consume all available memory, overwrite another application's data, or take permanent control of the processor. The OS ensures that resources are shared in a controlled manner.</p>

            <h2>Responsibilities</h2>

            <p>An operating system has several import responsibilities</p>

            <ol>
                <li><strong>Managing running programs.</strong> The OS starts, pauses, resumes, and terminates programs while coordinating multiple programs that run at the same time.</li>
                <li><strong>Managing the processor.</strong> Many apps may be ready to run, but the computer has a limited number of processor cores. The OS decides which program should run and when it should be paused so another program can use the processor. This is known as <em>CPU scheduling</em>.</li>
                <li><strong>Managing memory.</strong> Programs require memory to store instructions and data. The OS tracks which parts of memory are being used, provides memory to apps. and prevents one app from freely accessing another app's memory.</li>
                <li><strong>Managing files and storage.</strong> The OS organizes persistent data using files and directories. It keeps track of where files are stored, who can access them, and how data is read from or written to storage devices.</li>
                <li><strong>Managing hardware devices.</strong> Devices such as keyboards, displays, storage drives, cameras, and network cards all behave differently. The OS communicates with these devices through specialized software called <em>device drivers</em> and exposes simpler interfaces to applications.</li>
                <li><strong>Providing protection.</strong> The OS prevents apps from performing unrestricted ooperations. It controls access to files, memory, devices, and other programs. This limits the damage that can be caused by bugs or malicious software.</li>
            </ol>

            <h3>Example</h3>

            <p>Suppose you open a code editor and runa program while music is playing from a music player desktop app in the background. Several things are happening at the same time.</p>

            <ul>
                <li>The code editor needs memory to store the file you are editing.</li>
                <li>The compiler needs processor time to build the program.</li>
                <li>The program may need to read files or connect to the internet.</li>
                <li>The music player needs regular processor time and access to the audio device.</li>
            </ul>

            <p>All of these applications share the same computer. The OS coordinates them so that:</p>

            <ul>
                <li>The apps receive processor time.</li>
                <li>Each app gets the memory it needs.</li>
                <li>They can access files without corrupting one another's data.</li>
                <li>The music continues playing while the program is being compiled.</li>
                <li>One app cannot freely access another app's private memory. </li>
            </ul>

            <blockquote>
                <p>The OS creates the experience that manyu independent programs are running smoothly, even though they are sharing the same physical resources.</p>
            </blockquote>

            <h2>Operating system vs kernel</h2>

            <p>The terms <em>operating system</em> and <em>kernel</em> are related, but they do not mean exactly the same thing. The <strong>kernel</strong> is the central and most privileged part of an OS. It directly manages core resources such as the processor, memory, devices, and running programs.</p>

            <p>The complete OS may also include system libraries, command-line tools, background services, configuration utilities, and a graphical interface. For example, Linux technically refers to a kernel. A complete Linux distribution combines the Linux kernel with many additional tools and services.</p>

            <p><img className="img-in-reading" src={KernelInTheOS} alt="The the kernel fits into the OS" /></p>

            <p>The shell, libraries, and kernel together are what people usually mean by the <em>operating system</em>. Only the kernel runs with full control of the machine. An app often works through the libraries and tools above it, but it can also ask the kernel directly through a system call.</p>

            <p>For now, you can think of the kernel as the core component responsible for controlling the machine, while the OS is the broader environment built around it.</p>

            <blockquote>
                <p>OS knowledge helps explain production problems such as high CPU usuage, memory exhaustion, slow file operations, excessive concurrency, and applications running out of available connectioins. A basic understanding of how the OS manages resources helps you design more reliable apps while debugging them more effectively.</p>
            </blockquote>

            <p><img className="img-in-reading" src={OSJobs} alt="Two main jobs of the os are abstraction and arbitration" /></p>

            <hr />

            <h2>Review</h2>

            <ul>
                <li>An operating system is the software layer between applications and hardware.</li>
                <li>It makes hardware easier to use by providing abstractions such as running programs, memory, files, and network connections.</li>
                <li>Acts as a resource manager by coordingating access to the processor, memory, storage, and hardware devices.</li>
                <li>Protects apps and users by controlling which resources each program is allowed to access.</li>
            </ul>

            <blockquote>
                <p>The OS makes hardware convenient to use, shares resources between programs, and prevents programs from interfering with one another.</p>
            </blockquote>

            {/* <div className="">
                            <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                                {recursiveRecipe}
                            </SyntaxHighlighter>
                        </div> */}

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="what-is-an-operating-system"
            />
        </div>
    )
}