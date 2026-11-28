import { Link } from 'react-router-dom'

const sections = [
    // Phase 1 - Foundation
    { name: 'Intro to C', path: 'intro-to-c' },
    { name: 'Variables & Data Types', path: 'variables-and-data-types' },
    { name: 'Memory Layout', path: 'memory-layout' },
    { name: 'Pointers', path: 'pointers' },
]

export default function CLanding() {
    return (
        <main>
            <div className="container">
                <h1>Intro to C</h1>
                <ul>
                    {sections.map(section => (
                        <li key={section.path}>
                            <Link to={`/c/${section.path}`}>{section.name}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    )
}