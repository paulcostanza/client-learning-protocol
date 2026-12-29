import SectionDrawer from '../../../../components/SideBarNav'
import PrevNextSection from '../../../../components/PrevNextSection'
import { Outlet } from 'react-router-dom'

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

export default function OperatingSystemsSectionLayout() {
    return (
        <main>
            <SectionDrawer
                sections={sections}
                basePath='/operating-systems'
            />
            <main>
                <div className="container">
                    <Outlet />
                    <PrevNextSection sections={sections} basePath='/operating-systems' />
                </div>
            </main>
        </main>
    )
}