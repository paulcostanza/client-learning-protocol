import { Link } from 'react-router-dom'

const sections = [
    // Intro to OS
    { name: 'What is an Operating System?', path: 'what-is-an-operating-system' },
    { name: 'Running A Program', path: 'running-a-program' },
    { name: 'Setting Up Your Environment', path: 'setting-up-your-environment' },
    { name: 'Learn C First', path: 'learn-c-first' },
    { name: 'Essential System Tools', path: 'essential-system-tools' },
    // Hardware Foundations
    { name: 'CPU Execution', path: 'cpu-execution' },
    { name: 'Privilege Levels', path: 'privilege-levels' },
    { name: 'Memory Hierarchy', path: 'memory-hierarchy' },
]

export default function OperatingSystemsLanding() {
    return (
        <main>
            <div className="container">
                <h1>Operating Systems Sections</h1>
                <ul>
                    {sections.map(section => (
                        <li key={section.path}>
                            <Link to={`/operating-systems/${section.path}`}>{section.name}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    )
}