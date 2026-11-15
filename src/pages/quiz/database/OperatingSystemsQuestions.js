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
]