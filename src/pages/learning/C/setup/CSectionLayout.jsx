import SectionDrawer from '../../../../components/SideBarNav'
import PrevNextSection from '../../../../components/PrevNextSection'
import { Outlet } from 'react-router-dom'

const sections = [
    // Phase 1 - Foundation
    { name: 'Intro to C', path: 'intro-to-c' },
    { name: 'Variables & Data Types', path: 'variables-and-data-types' },
    { name: 'Memory Layout', path: 'memory-layout' },
    { name: 'Pointers', path: 'pointers' },
]

export default function CSectionLayout() {
    return (
        <main>
            <SectionDrawer
                sections={sections}
                basePath='/c'
            />
            <main>
                <div className="container">
                    <Outlet />
                    <PrevNextSection sections={sections} basePath='/c' />
                </div>
            </main>
        </main>
    )
}