import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import MemoryHierarchyWithTime from '../../../assets/OperatingSystems/MemoryHierarchy/memory hierarchy with time.png'
import CPUCachingDataChart from '../../../assets/OperatingSystems/MemoryHierarchy/cpu caching data chart.png'
import AccessLatencyAcrossTheMemoryHierarchy from '../../../assets/OperatingSystems/MemoryHierarchy/access latency across the memory hierarchy.png'
import TraverseRowVsColumn from '../../../assets/OperatingSystems/MemoryHierarchy/traverse row vs column.png'
import WhyLoopOrderChangesTheRuntime from '../../../assets/OperatingSystems/MemoryHierarchy/why loop order changes the runtime.png'
import MemoryStall from '../../../assets/OperatingSystems/MemoryHierarchy/memory stall.png'

export default function MemoryHierarchy() {
    const quizImports = {
        python: () => import('../../../pages/quiz/database/OperatingSystemsQuestions.js')
    }

    const firstPlusSecond = `int result = first + second;`

    const valuesArray = `int values[] = {10, 20, 30, 40, 50, 60};`

    const forLoopTotal = `int total = 0;

for (int i = 0; i < 1000; i++) {
    total += i;
}`

    const sequentialArrayTraversal = `for (int i = 0; i < length; i++) {
    total += values[i];
}`

    const linkedList = `while (node != NULL) {
    total += node->value;
    node = node->next;
}`

    const largeTwoDimensionalArray = `int matrix[ROWS][COLUMNS];`

    const traversingRowVsColumn = `// traverse row by row
for (int row = 0; row < ROWS; row++) {
    for (int column = 0; column < COLUMNS; column++) {
        total += matrix[row][column];
    }
}
    
// traverse column by column
for (int column = 0; column < COLUMNS; column++) {
    for (int row = 0; row < ROWS; row++) {
        total += matrix[row][column];
    }
}`

    return (
        <div className="container">
            <h1>Memory Hierarchy: why latency matters</h1>

            <p>A modern CPU can execute billions of instructions every second. But many of those instructions need data, and that data may not be immediately available.</p>

            <p>If the processor had to fetch every value from main memory or storage, it would spend much of its time waiting. To reduce this delay, computer systems organize data across several layers of storage. Small and fast storage is placed close to the CPU (physically closer), while larger and slower storage is placed farther away. This organization is called the <strong>memory hierarchy</strong>.</p>

            <p>From fastest and smallest to slowest and largest, the levels are CPU registers, L1 cache, L2 cache, L3 cache, main memory, and persistent storage. Each level balances three properties:</p>


            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Level</th>
                        <th>Speed</th>
                        <th>Capacity</th>
                        <th>Cost per byte</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Registers</td>
                        <td>Extremely fast</td>
                        <td>Extremely small</td>
                        <td>Very high</td>
                    </tr>
                    <tr>
                        <td>CPU cache</td>
                        <td>Very fast</td>
                        <td>Small</td>
                        <td>High</td>
                    </tr>
                    <tr>
                        <td>Main memory</td>
                        <td>Slower</td>
                        <td>Large</td>
                        <td>Moderate</td>
                    </tr>
                    <tr>
                        <td>SSD or disk</td>
                        <td>Much slower</td>
                        <td>Very large</td>
                        <td>Low</td>
                    </tr>
                </tbody>
            </table>

            <p>The closer the data is to the CPU, the faster it can usually be accessed.</p>

            <p><img className="img-in-reading" src={MemoryHierarchyWithTime} alt="each level of memory with how long it takes to access said level" /></p>

            <h2>Why one type of memory is not enough</h2>

            <p>Ideally, a computer would have a huge amount of memory that is as fast as a CPU register and as inexpensive as storage. In practice however, such memory does not exist.</p>

            <p>Fast memory is expensive and difficult to build in large quantities. Larger memory is more affordable, but it takes longer to access.</p>

            <p>The memory hierarchy combines several technologies so that the system appears both fast and spacious. Frequently used data is kept near the CPU. Less frequently used data remains in larger, slower storage until it is needed. This design works because programs usually do not access all their data equally. At any moment, they tend to repeatedly use a relatively small portion of their instructions and data.</p>

            <h2>CPU Registers</h2>

            <p><strong>Registers</strong> are small storage locations inside the CPU. They hold values that the processor needs immediately, such as function arguments, addresses, arithmetic operands, and intermediate results.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {firstPlusSecond}
                </SyntaxHighlighter>
            </div>

            <p>The CPU may place <code>first</code> and <code>second</code> into registers, add them, and store the result in another register. Accessing a register is extremely fast because the data is already inside the processor. However, the number of registers is limited.</p>

            <p>A program cannot keep all its variables in registers. The compiler decides which values should remain there and which must be stored elsewhere.</p>

            <blockquote>
                <p>Registers form the top of the memory hierarchy: they are the fastest storage available to normal instruction execution, but also the smallest.</p>
            </blockquote>

            <h2>CPU caches</h2>

            <p>Main memory is much slower than the CPU. To reduce the number of times the processor must wait for RAM, modern CPUs include small amounts of fast memory called <em>cache</em>.</p>

            <p>The <strong>cache</strong> stores copies of recently accessed instructions and data. When the CPU needs a value, it first checks whether that value is already in the cache. If it is present, the access is called a <strong>cache hit</strong>. If it is not present, the access is a <strong>cache miss</strong>. The processor must retrieve the data from a lower level, which takes longer.</p>

            <p><img className="img-in-reading" src={CPUCachingDataChart} alt="What happens when you have a cache miss or a cache hit" /></p>

            <p>Both branches return the same value to the program. The difference is time... the hit path finishes in a few cycles while the miss path can cost hundreds of cycles.</p>

            <p>Caches are managed mostly by hardware. Applications do not normally issue commands such as <em>store this variable in L1 cache</em>. Instead, the processor automatically moves data between cache and memory according to its <strong>caching policies</strong>.</p>

            <h2>L1, L2, and L3 Cache</h2>

            <p>Modern processors usually contain multiple cache levels.</p>

            <p>The <strong>L1 cache</strong> is the smallest and fastest. It is located very close to each CPU core and is often divided into separate instruction and data caches. The instruction cache stores recently executed machine instructions. The data cache stores values used by those instructions.</p>

            <p>The <strong>L2 cache</strong> is larger but slightly slower. It provides another opportunity to find data before accessing main memory.</p>

            <p>The <strong>L3 cache</strong> is larger again and is commonly shared between multiple CPU cores.</p>

            <p>A simplified lookup looks like this:</p>

            <ol>
                <li>The value is not available in a register.</li>
                <li>L1 cache is checked. On a miss, the search continues.</li>
                <li>L2 cache is checked. On a miss, the search continues.</li>
                <li>L3 cache is checked. On a miss, the search continues.</li>
                <li>Main memory supplies the data.</li>
            </ol>

            <p>The search stops at the first level that holds the data, so most accesses never travel the full path. Each cache level reduces the chance that the CPU must wait for slower memory.</p>

            <p>The exact cache layout varies between processors. Some CPUs have additional levels or use different sharing arrangements.</p>

            <h2>Cache lines</h2>

            <p>Caches do not normally move individual variables one at a time. Instead, they transfer fixed-size blocks called <em>cache lines</em>.</p>

            <p>A <strong>cache line</strong> often contains several adjacent bytes from memory. When the CPU reads one value, nearby values are brought into the cache as well.</p>

            <p>Suppose we have an array that contains:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {valuesArray}
                </SyntaxHighlighter>
            </div>

            <p>When the CPU reads <code>values[0]</code>, the cache line may also contain several following elements. Reading <code>values[1]</code> next can therefore be much faster because the required data may already be present.</p>

            <p>This behavior is one reason sequential access is often faster than random access.</p>

            <h2>Main memory</h2>

            <p>Main memory, commonly called RAM, stores the active code and data used by running programs. When a program starts, its instructions and required data are made available through memory. As the program runs, it uses RAM for its stack, heap, libraries, and other working data.</p>

            <p>RAM is much larger than CPU cache, which means it is also slower.</p>

            <p>The difference matters because the CPU can complete many operations compared to the time required to fetch data from the main memory.</p>

            <p>If a program frequently requests data that is not present in the cache the processor may spend significant time stalled while waiting for memory.</p>

            <p>RAM is also volatile and its contents are lost when power is removed. Persistent data must therefore be stored elsewhere.</p>

            <h2>Persistent Storage</h2>

            <p>Solid-state drives and hard disk drives provide persistent storage. They hold executables, databases, documents, images, logs and other files even after the machine is turned off.</p>

            <p>Storage capacity is much larger than RAM, but access is considerably slower. Before the CPU can directly work with data stored in a file, that data generally needs to be brought into memory...</p>

            <ol>
                <li>The file sits on storage</li>
                <li>It is loaded into main memory</li>
                <li>It is copied into CPU cache when accessed</li>
                <li>CPU instructions use it</li>
            </ol>

            <p>Data climbs the hierarchy one level at a time. An instruction cannot reach directly into a file on disk, which is why reading a file involves copies through memory before the CPU ever sees the bytes.</p>

            <p><img className="img-in-reading" src={AccessLatencyAcrossTheMemoryHierarchy} alt="How long it takes to access data from different memory levels" /></p>


            <blockquote>
                <p>The operating system helps coordinate movement between storage and memory. We will explore that process later when studying file systems, paging, and I/O. For now, the key idea is that storage provides capacity and persistence, while memory and cache provide speed.</p>
            </blockquote>

            <h2>Locality of reference</h2>

            <p>The memory hierarchy is effective because programs tend to exhibit <strong>locality of reference</strong>.</p>

            <p>Locality means that memory accesses are not completely random. Programs usually reuse recently accessed data or access nearby locations. We have two important forms of locality.</p>

            <h3>Temporal locality</h3>

            <p><strong>Temporal locality</strong> means that recently accessed data is likely to be accessed again soon.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {forLoopTotal}
                </SyntaxHighlighter>
            </div>

            <p>The variables <code>total</code> and <code>i</code> are used repeatedly. Keeping them close to the CPU improves performance. Frequently called functions and repeatedly accessed variables also benefit from temporal locality.</p>

            <h3>Spatial locality</h3>

            <p><strong>Spatial locality</strong> means that when a program accesses one memory location, it is likely to access nearby locations soon. Sequential array traversal is a common example:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {sequentialArrayTraversal}
                </SyntaxHighlighter>
            </div>

            <p>The array elements are adjacent in memory. Fetching one cache line can make several upcoming elements available.</p>

            <p>Now a linked list may have weaker spatial locality because its nodes can be scattered across memory:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {linkedList}
                </SyntaxHighlighter>
            </div>

            <p>Even if the array and linked list contain the same values, the array may be faster to traverse because its layout uses the cache more effectively.</p>

            <h2>Why memory access patterns matter</h2>

            <p>Two programs can perform the same number of operations but have very different execution times. Consider a large two-dimensional array:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {largeTwoDimensionalArray}
                </SyntaxHighlighter>
            </div>

            <p>In C, rows are stored next to each other in memory. Traversing row by row follows the memory layout, while traversing column by column jumps between distant locations.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {traversingRowVsColumn}
                </SyntaxHighlighter>
            </div>

            <p>The difference is what each step does to the cache line that was just loaded:</p>

            <p><img className="img-in-reading" src={TraverseRowVsColumn} alt="Comparing traversing a 2D array row by row vs column by column" /></p>

            <p>Both versions read the same number of values. However, the row-by-row version usually has better spatial locality and produces fewer cache misses.</p>

            <blockquote>
                <p>The order in which a program accesses data can matter as much as the number of operations it performs.</p>
            </blockquote>

            <p><img className="img-in-reading" src={WhyLoopOrderChangesTheRuntime} alt="Comparing traversing a 2D array row by row vs column by column visualized with two different grid representations in memory" /></p>

            <h2>What happens during a cache miss</h2>

            <p>Suppose the CPU needs a value that is not available in its registers or caches. The processor requests the cache line containing that value from a lower memory level.</p>

            <p>While the data is being retrieved, the CPU may try to execute other independent instructions. Modern processors can rearrange and overlap work to hide some of the delay. However, if later instructions depend on the missing value, execution may have to wait. This delay is called <strong>memory stall</strong>.</p>

            <p>A program with fequent cache misses may therefore use the CPU inefficiently, even when its algorithm appears simple. Adding more CPU cores or increasing clock speed does not automatically solve poor memory-access behavior.</p>

            <p><img className="img-in-reading" src={MemoryStall} alt="The memory levels reacting to a memory stall" /></p>

            <h2>Multicore CPUs and shared data</h2>

            <p>Each CPU core commonly has private caches, while some lower cache levels may be shared. This intoduces a challenge when multiple cores access the same data.</p>

            <p>Suppose one core updates a value that another core has cached. The processor must ensure that both cores do not continue using inconsistent copies indefinitely. Modern processors use <strong>cache-coherence protocols</strong> to coordinate these copies. The hardware handles most of this automatically, but shared writes can still be expensive because cache lines may need to move between cores.</p>

            <p>This becomes important in <em>concurrent</em> programs, especially when several threads frequently update nearby memory.</p>

            <h2>Memory capcacity vs. memory speed</h2>

            <p>Developers often focus on how much memory a program uses. Capacity matters because a program cannot exceed the memory available to it. But access speed also matters. A data structure that fits comfortably in cache can behave very differently from one that is much larger.</p>

            <p>For example, repeatedly searching a small lookup table may be extremely fast because the table stays cached. As the table grows, more accesses may need to reach main memory. This can cause performance to degrade even when the algorithm and number of operations remain unchanged.</p>

            <p>The working data used by a program during a period of execution is often called its <strong>working set</strong>. Programs usually perform better when their active working set fits within faster levels of the memory hierarchy.</p>

            <h2>Memory hierarchy in backend systems</h2>

            <p>The memory hierarchy influences many backend workloads.</p>

            <ul>
                <li>Database organize pages and indexes to reduce expensive storage and memory access. In-memory caches attempt to keep frequently requested data closer to the CPU than a database or remote service.</li>
                <li>Data-processing systems often process records in batches because sequential access is usually more efficient than following scattered pointers.</li>
                <li>Data structure choice matters. Arrays and compact hash tables often have better locality than object-heavy structures with many separate allocations.</li>
            </ul>

            <p>This does not mean every application should be manually optimized for CPU caches. Correctness and maintainability still come first. However, when a program processes large amounts of data or operates under strict latency requirements, understanding the memory hierarchy helps explain performance that algorithmic complexity alone cannot.</p>

            <h2>Mental model</h2>

            <p>Think of the memory hierarchy as a desk, a nearby cabinet, and a distant archive.</p>

            <ul>
                <li>The values currently in registers are like items already in your hands.</li>
                <li>Cache contains items placed on the desk because they are liekly to be needed soon.</li>
                <li>Main memory is the nearby cabinet. It holds much more, but retrieving something takes longer.</li>
                <li>Persistent storage is the archive. It holds a large amount of information safely, but accessing it is much slower.</li>
            </ul>

            <p>Good performance comes from keeping frequently used data near the CPU and accessing memory in predictable patterns.</p>

            <hr />

            <h2>Review</h2>

            <p>The memory hierarchy organizes storage into layers that trade speed for capacity.</p>

            <p>Registers are the fastest and smallest level. CPU caches store recently used instructions and data. Main memory holds the active state of running programs, while SSDs and disks provide large, persistent storage.</p>

            <p>Caches are effective because programs exhibit temporal and spatial locality. They tend to reuse recently accessed values and access nearby memory locations.</p>

            <p>When data is not available in the cache, the CPU may need to wait for a slower memory level. Frequent cache misses can significantly reduce performance.</p>

            <blockquote>
                <p>A program runs fastest when the data it needs is already close to the CPU.</p>
            </blockquote>

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="memory-hierarchy"
            />
        </div>
    )
}