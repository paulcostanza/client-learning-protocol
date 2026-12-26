export default [
    {
        id: 1,
        type: 'checkbox',
        category: 'operating-systems',
        subcategory: 'what-is-an-operating-system',
        title: '',
        question: `What is true about the kernel and the OS?`,
        options: [
            'the terms are synonymous because every OS component has full machine control',
            'the kernel is the privileged core',
            'the OS includes the kernel, libraries, tools, and services',
            'the kernel provides user tools',
            'the OS only controls hardware devices',
            'the kernel only manages applications',
            'the OS only manages files and directories',
        ],
        random: true,
        answer: ['the kernel is the privileged core', 'the OS includes the kernel, libraries, tools, and services',],
        description: `The kernel is the central, priviledged component that directly manages processors, memory, devices, and running programs.  \nThe OS includes libraries, shells, utilities, services, the kernel, and most likely a graphical interface.  \nUser tools are not the kernel, management is not divided into apps versus files, and most OS components do not have the kernel's full control.`
    },
    // {
    //     id: 2,
    //     type: 'input',
    //     category: 'operating-systems',
    //     subcategory: 'what-is-an-operating-system',
    //     title: '',
    //     question: `An app saves text to a file. Which sequence best describes how the request reaches the storage hardware?`,
    //     options: [""],
    //     random: false,
    //     answer: "\\s*5,432.10\\s*",
    //     description: `Answer: \`5,432.10\`  \n\`,\` adds the thousands separator while \`.2f\` shows exactly two decimal places.`
    // },
    {
        id: 2,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'what-is-an-operating-system',
        title: '',
        question: `An app saves text to a file. Which sequence best describes how the request reaches the storage hardware?`,
        options: [
            'the OS reports device geometry, the app selects blocks, and the driver decides whether access is allowed.',
            'the app requests a file update, the OS checks access and organizes storage, and a device driver controls the hardware',
            'the app chooses unused blocks, a library issues hardware-specific writes, and the OS remembers the filename',
            'the driver first creates directories, the app reserves physical locations, and the OS later checks permissions',
        ],
        random: true,
        answer: 'the app requests a file update, the OS checks access and organizes storage, and a device driver controls the hardware',
        description: `The app uses the file abstraction rather than selecting physical blocks.  \nThe OS checks whether the operation is permitted, manages the file and its storage, and communicates with the device through a driver.  \nLibraries do not normally bypass the kernel with hardware-specific writes, apps do not reserve disk locations themselves, and access policy is enforced by the OS rather than decided by the device driver.`
    },
    {
        id: 3,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'what-is-an-operating-system',
        title: '',
        question: `A compiler is using substantial CPU time, yet background music continues playing smoothly. Which OS action best explains this behavior?`,
        options: [
            'schedule both programs by assigning processor time and pausing one when necessary',
            'give the compiler permanent core ownership while the music player controls audio hardware directly',
            'reserve equal amounts of storage space so both programs remain responsive',
            'require the apps to negotiate processor access directly with each other',
        ],
        random: true,
        answer: 'schedule both programs by assigning processor time and pausing one when necessary',
        description: `- CPU scheduling lets the OS choose which ready program runs and when one should be paused so another can execute.
- Permanent processor ownership could starve other work, and apps do not negotiate direct access to processor cores or control devices without OS mediation.
- Storage allocation does not determine how processor time is shared. `
    },
    {
        id: 4,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'what-is-an-operating-system',
        title: '',
        question: `Suppose an OS retained convenient file interfaces but gave apps unrestricted access to physical memory and devices. What would be the most direct consequence?`,
        options: [
            'files and directories would stop hiding physical storage block layouts',
            'a faulty program could corrupt another program\'s memory or device state',
            'programs could no longer request processor time through OS interfaces',
            'apps would need separate source code for each storage model they use',
        ],
        random: true,
        answer: 'a faulty program could corrupt another program\'s memory or device state',
        description: `Protection depends on the OS restricting access to memory, devices, files, and other programs. Removing those restrictions would let a buggy or malicious app damage another app's data or misuse hardware.`
    },
    {
        id: 5,
        type: 'checkbox',
        category: 'operating-systems',
        subcategory: 'running-a-program',
        title: '',
        question: `What is true about a program and a process?`,
        options: [
            'a program is a passive file',
            'a process is a running instance with assigned state',
            'a program is a scheduled task',
            'a process is a program\'s executable file',
            'a program owns a PID',
            'a process only owns machine instructions',
            'a program is loaded into the heap',
            'a process remains stored on disk',
            'a process is a passive file',
            'a program is a running instance with assigned state',
        ],
        random: true,
        answer: ['a program is a passive file', 'a process is a running instance with assigned state'],
        description: `A program is passive code and data stored in a file. Starting it creates a process with an address space, CPU state, PID, permissions, and other managed resources.`
    },
    {
        id: 6,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'running-a-program',
        title: '',
        question: `A native executable is valid for the machine and depends on shared libraries. Which description best matches how it is prepared for execution?`,
        options: [
            'the OS validates the executable, and the loader prepares dependencies while code may be loaded on demand',
            'the CPU parses the executable header and directly resolves all external library references',
            'every executable page and required library is copied into physical memory before the kernel creates any process state',
            'the shell stores the instructions in the heap and chooses the app\'s entry point',
        ],
        random: true,
        answer: 'the OS validates the executable, and the loader prepares dependencies while code may be loaded on demand',
        description: `The executable contains structured loading information, including its architecture, regions, entry point, and dependencies. The OS validates it, and the dynamic loader helps locate shared libraries and connect references.  \nModern systems do not need to copy every page into physical memory immediately, the CPU does not perform dynamic linking, and the shell does not construct the process heap nor selects the executable's declared entry point.`
    },
    {
        id: 7,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'running-a-program',
        title: '',
        question: `When a user runs \`python app.py\`, what execution path takes place?`,
        options: [
            'the OS converts \`app.py\` into native machine code before creating the python process',
            'the OS starts the python interpreter, which initializes its runtime and then reads and exectues \`app.py\`',
            'the shell executes \`app.py\` directly, while python provides libraries only after startup',
            'the CPU treats the script as an executable format and begins at its declared entry point',
        ],
        random: true,
        answer: 'the OS starts the python interpreter, which initializes its runtime and then reads and exectues \`app.py\`',
        description: `The OS directly starts the python interpreter as a process. The interpreter performs runtime setup and reads the script to execute it.  \nThe OS does not first compile the script into a native executable, and the shell does not execute python source as machine instructions. A python source file is also not a native executable whose entry point the CPU can be use directly.`
    },
    {
        id: 8,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'running-a-program',
        title: '',
        question: `A process calls \`printf\` to display text in a terminal. Which sequence correctly identifies the user/kernel boundary?`,
        options: [
            'the library formats the text in user space, then a write system call transfers control to the kernel',
            'the library formats the text and modifies the terminal using ordinary user-mode memory operations without entering the kernel',
            'the kernel formats the text, returns to user space, and the library write directly to the terminal hardware',
            'the scheduler formats the text, blocks the process, and asks the shell to copy the result ot the display',
        ],
        random: true,
        answer: 'the library formats the text in user space, then a write system call transfers control to the kernel',
        description: `\`printf\` normally performs formatting in user space. To request terminal output, the runtime or standard library issues a write system call, causing a controlled transfer into the kernel.`
    },
    {
        id: 9,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'cpu-execution',
        title: 'Vendor to-do',
        question: `A vendor wants the same C application to run natively on x86-64 and ARM systems. What must the vendor do?`,
        options: [
            'run one executable because identical source implies identical machine instructions',
            'let each OS translate the executable during every instruction fetch',
            'compile the source separately for each target instruction set'
        ],
        random: true,
        answer: 'compile the source separately for each target instruction set',
        description: `A compiler must generate machine instructions for the target processor architecture, so x86-64 and ARM normally need separate native builds.`
    },
    {
        id: 10,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'cpu-execution',
        title: 'A, followed by B',
        question: `An addition instruction has already been fetched. The CPU next identifies its operation and operand registers, then performs the arithmetic. Which two stages are occurring in order?`,
        options: [
            'decode, followed by execute',
            'decode, followed by fetch',
            'execute, followed by decode',
            'execute, followed by fetch',
            'fetch, followed by execute',
            'fetch, followed by decode',
        ],
        random: true,
        answer: 'decode, followed by execute',
        description: `Decode identifies the instruction's operation and operands, and then execute performs the addition and updates the processor state.  

Fetch has already retrieved the instruction, so another fetch is not the next step. Execution cannot precede identifying the operation, and compilation occurs before the program runs rather than inside the CPU's instruction cycle.`
    },
    {
        id: 11,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'cpu-execution',
        title: 'Corruption',
        question: `A function call reaches its target and finishes its calculation, but the saved return location has been corrupted. What most directly happens when the function returns?`,
        options: [
            'condition flags redirect execution to the caller\'s next instruction',
            'the return changes the program counter to the corrupted saved address',
            'the calling convention infers the caller from the argument registers',
        ],
        random: true,
        answer: 'the return changes the program counter to the corrupted saved address',
        description: `Return resumes execution by placing the saved return location into the program counter. If that location is corrupted, execution continues at an unintended address.
        
Condition flags govern conditional branches rather than function returns, and a calling convention specifies argument and return-value placement rather than discovering the caller dynamically.`
    },
    {
        id: 12,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'privilege-levels',
        title: 'Root user launch',
        question: `A Linux process is launched by the root user. Which statement correctly describes its CPU privilege?`,
        options: [
            'it remains in user mode as its identity expands kernel-granted permissions and not CPU instruction privileges',
            'it may directly modify kernel memory but must request permission before accessing devices',
            'it executes in the most privileged ring, Ring 0, until it exits, while the kernel policiy limits its operations'
        ],
        random: true,
        answer: 'it remains in user mode as its identity expands kernel-granted permissions and not CPU instruction privileges',
        description: `Root is an operating-system identity, not a CPU privilege level. A root-owned process normally remains in user mode and must enter the kernel through controlled entry points.`
    },
    {
        id: 13,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'privilege-levels',
        title: 'Config file request',
        question: `A user-mode application requests data from a configuration file. How is the protected operation normally performed?`,
        options: [
            'the library grants temporary permission to issue commands to the storage controller',
            'the application maps raw disk blocks into user space and checks permissions before reading them directly',
            'a predfined entry transfers control to the kernel, which validates and performs the read',
            'the scheduler starts a user process that may read unrestricted physical disk blocks'
        ],
        random: true,
        answer: 'a predfined entry transfers control to the kernel, which validates and performs the read',
        description: `The app enters the kernel through a predefined operating-system entry point. The kernel is what validates the path, permissions/operation, communicates with the file system/device, and then returns to user mode.`
    },
    {
        id: 14,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'privilege-levels',
        title: 'No way Process A',
        question: `Process A and Process B both execute in user mode. What primarily prevents Process A from directly loading data from Process B's private memory?`,
        options: [
            'Process B\'s pages become kernel-only whenever Process B is not currently scheduled',
            'the kernel checks both processes\' user identities before permitting each user-space memory load',
            'the CPU uses Process A\'s memory mappings, which do not permit access to Process B\'s private pages',
        ],
        random: true,
        answer: 'the CPU uses Process A\'s memory mappings, which do not permit access to Process B\'s private pages',
        description: `Both processes have the same user-mode CPU privilege, so privilege level alone cannot separate them. The OS configures distinct per-process memory mappings, and the CPU applies Process A's mappings while A runs.`
    },
    {
        id: 15,
        type: 'radio',
        category: 'operating-systems',
        subcategory: 'privilege-levels',
        title: 'Larger is better',
        question: `Why can writing one large buffer be more efficient than making many one-byte operating-system requests?`,
        options: [
            'it keeps the application in kernel mode until the entire output beffer becomes full',
            'it prevents the CPU from selecting a different process\'s memory mappings during I/O',
            'it converts each write into an ordinary function call that bypasses CPU privilege and memory checks',
            'it amortizes entry, return, and request-validation costs across more data'
        ],
        random: true,
        answer: 'it amortizes entry, return, and request-validation costs across more data',
        description: `Each operating-system request can require controlled kernel entry, argument validation, service work, and a return to user mode. A larger buffer spreads those costs across more bytes.
        
Buffering does not bypass privilege checks, freeze memory-mapping selection, or leave the application executing in kernel mode while it fills a user-space buffer.`
    },

]

/* 
MATCH QUESTIONS TO ADD

1.) Match each privilege-related mechanism with its defining behavior

- Privileged instruction: Causes a protection fault if user-mode code lacks permission to execute it
- Kernel-only memory: Occupies mapped addresses whose permissions reuect user-mode access
- Kernel mode: Allows trusted code to configure mappings, interrupts, and hardware devices
- Predefined entry point: Provides a controlled path for requesting an operating-system service
*/