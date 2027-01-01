import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import MemoryHierarchyWithTime from '../../../assets/OperatingSystems/MemoryHierarchy/memory hierarchy with time.png'
import MemoryHierarchyPyrimid from '../../../assets/OperatingSystems/MemoryHierarchy/memory hierarchy pyrimid.jpg'
import CPUCachingDataChart from '../../../assets/OperatingSystems/MemoryHierarchy/cpu caching data chart.png'
import L1L2L3Cache from '../../../assets/OperatingSystems/MemoryHierarchy/l1 l2 l3 cache.jpg'
import AccessLatencyAcrossTheMemoryHierarchy from '../../../assets/OperatingSystems/MemoryHierarchy/access latency across the memory hierarchy.png'
import MemoryLayout from '../../../assets/OperatingSystems/MemoryHierarchy/memory layout.png'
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

    const largeTwoDimensionalArray = `int matrix[3][3] = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};`

    const traversingRowVsColumn = `// Traverse row by row
for (int row = 0; row < ROWS; row++) {
    for (int column = 0; column < COLUMNS; column++) {
        total += matrix[row][column];
    }
}
// The access order is:
// 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9

    
// Now we will traverse column by column
for (int column = 0; column < COLUMNS; column++) {
    for (int row = 0; row < ROWS; row++) {
        total += matrix[row][column];
    }
}
// The access order is:
// 1 → 4 → 7 → 2 → 5 → 8 → 3 → 6 → 9`

    const independentInstructions = `int a = 10;
int b = 20;
int c = a + b;

int x = 5;
int y = 15;
int z = x + y;`

    return (
        <div className="container">
            <h1>Memory Hierarchy: why latency matters</h1>

            <p>A modern CPU can execute billions of instructions every second. But many of those instructions need data, and that data may not be immediately available.</p>

            <p>If the processor had to fetch every value from main memory or storage, it would spend much of its time waiting. To reduce this delay, computer systems organize data across several layers of storage. Small and fast storage is placed close to the CPU (physically closer), while larger and slower storage is placed farther away. This organization is called the <strong>memory hierarchy</strong>.</p>

            <blockquote>
                <p>Modern CPUs can perform certain operations while waiting for other operations to complete, using techniques such as instruction pipelining and out-of-order execution. But don't worry about that quite yet. Just know CPUs have techniques to reduce wasted time while waiting for data.</p>
            </blockquote>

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

            <p>The closer the data is to the CPU, the faster it can usually be accessed. RAM is slower because of how it's physically implemented and its distance/access path relative to the CPU.</p>

            <p><img className="img-in-reading" src={MemoryHierarchyWithTime} alt="each level of memory with how long it takes to access said level" /></p>

            {/* When I redo the pic, make sure to add in L3! */}

            <p><img className="img-in-reading" src={MemoryHierarchyPyrimid} alt="a more detained pic of each level of memory" /></p>

            <h2>Why one type of memory is not enough</h2>

            <p>Ideally, a computer would have a huge amount of memory that is as fast as a CPU register and as inexpensive as storage. In practice however, such memory does not exist.</p>

            <p>Fast memory is expensive and difficult to build in large quantities. Larger memory is more affordable, but it takes longer to access.</p>

            <p>The memory hierarchy combines several technologies so that the system appears both fast and spacious. Frequently used data is kept near the CPU. Less frequently used data remains in larger, slower storage until it is needed. This design works because programs usually do not access all their data equally. At any moment, they tend to repeatedly use a relatively small portion of their instructions and data.</p>

            <blockquote>
                <p>The memory heirarchy acts as an enginerring solution that balances performance, capacity, manufacturing cost, and power consumption.</p>
            </blockquote>

            <h2>CPU Registers</h2>

            <p><strong>Registers</strong> are small storage locations inside the CPU. They hold values that the processor needs immediately, such as function arguments, addresses, arithmetic operands, and intermediate results.</p>

            <p>Registers are not the same thing as variables in your C code. A variable is something you declare in your program. A register is a physical storage location that the CPU uses to execute instructions.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {firstPlusSecond}
                </SyntaxHighlighter>
            </div>

            <p>A high-level view of how the CPU might tackle this:</p>

            <ul>
                <li>The values of <code>first</code> and <code>second</code> are loaded into registers <code>A</code> and <code>B</code></li>
                <li>The CPU performs the addition and the result is stored inside register <code>C</code></li>
                <li>The result in register <code>C</code> is stored into <code>result</code> in your code.</li>
            </ul>

            <p>The CPU does not need to perform the addition directly on the original variables in RAM. It can work with tvalues held in registers. Accessing a register is extremely fast because the data is already inside the processor. However, the number of registers is limited.</p>

            <p>A program cannot keep all its variables in registers. The compiler decides which values should remain there and which must be stored elsewhere. Notice how when you write code you never manually assign every variable to a physical CPU register? This is because the compiler translates your C code into machine instructions and decides how to use the avaialable registers in a process called <strong>register allocation</strong>.</p>

            <ul>
                <li>Compiler: decides how to allocate registers and generates machine instructions.</li>
                <li>CPU: executes those instructions and performs the operation.</li>
            </ul>

            <p>If there are not enough registers available for everything the program needs, the compiler may move some values into memory instead in a process called <strong>register spilling</strong>.</p>

            <blockquote>
                <p>Registers form the top of the memory hierarchy: they are the fastest storage available to normal instruction execution, but also the smallest.</p>
            </blockquote>

            <h2>CPU caches</h2>

            <p>Main memory is much slower than the CPU. To reduce the number of times the processor must wait for RAM, modern CPUs include small amounts of fast memory called <em>cache</em>.</p>

            <p>The <strong>cache</strong> stores copies of recently accessed instructions and data. RAM is significantly slower than CPU registers. When the CPU needs a value, it first checks whether that value is already in the cache. If the CPU constantly had to retrieve data from RAM, it would spend a lot of time waiting. Caches helps reduce those delays by keeping copies of data closer to the CPU.</p>

            <p>If it is present when checking cache, the access is called a <strong>cache hit</strong>. If it is not present, the access is a <strong>cache miss</strong>. When the cache miss occurs the processor must retrieve the data from a lower level, which takes longer.</p>

            <p><img className="img-in-reading" src={CPUCachingDataChart} alt="What happens when you have a cache miss or a cache hit" /></p>

            <p>Both branches return the same value to the program. The difference is time... the hit path finishes in a few cycles while the miss path can cost hundreds of cycles. Latency depends on which cache level misses and where the data is ultimately found.</p>

            <p>Caches are managed mostly by hardware. Applications do not normally issue commands such as <em>store this variable in L1 cache</em>. Instead, the processor automatically moves data between cache and memory according to its <strong>caching policies</strong>.</p>

            <h2>L1, L2, and L3 Cache</h2>

            <p>Modern processors usually contain multiple cache levels.</p>

            <p><img className="img-in-reading" src={L1L2L3Cache} alt="an abstract look at l1, l2, & l3 cache" /></p>

            <p>The <strong>L1 cache</strong> is the smallest and fastest. It is located very close to each CPU core and is often divided into separate instruction and data caches. The instruction cache (L1i) stores recently executed machine instructions. The data cache (L1d) stores data/values used by those instructions. They are separated to allow the processor to retrieve instructions and data independently, important for the CPU to be able to access both constantly. This improves performance by avoiding competition for the same cache resources.</p>

            <p>The <strong>L2 cache</strong> is larger but slightly slower. It provides another opportunity to find data before accessing main memory.</p>

            <p>The <strong>L3 cache</strong> is larger again and is commonly shared between multiple CPU cores.</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Cache</th>
                        <th>Speed</th>
                        <th>Capacity</th>
                        <th>Typical arrangement</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>L1</td>
                        <td>Fastest</td>
                        <td>Smallest</td>
                        <td>Private to each core</td>
                    </tr>
                    <tr>
                        <td>L2</td>
                        <td>Slower than L1</td>
                        <td>Larger than L1</td>
                        <td>Usually private to each core</td>
                    </tr>
                    <tr>
                        <td>L3</td>
                        <td>Slower than L2</td>
                        <td>Larger than L2</td>
                        <td>Commonly shared between cores</td>
                    </tr>
                </tbody>
            </table>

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

            <p>Cache lines have a fixed size. For example, a common cache line is 64 bytes. Since a typical C <code>int</code> is 4 bytes, one cache line could hold 16 consecutive integers.</p>

            <p>Suppose we have an array that contains:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {valuesArray}
                </SyntaxHighlighter>
            </div>

            <p>When the CPU reads <code>values[0]</code>, the cache line may also contain several following elements. Reading <code>values[1]</code> next can therefore be much faster because the required data may already be present.</p>

            <p>This behavior is one reason sequential access is often faster than random access.</p>

            <h2>Main memory</h2>

            <p>Main memory, commonly called RAM, stores the active code and data used by running programs. When a program starts, the OS loads the necessary portions of its executable and data into memory. As the program runs, it uses RAM for its stack, heap, libraries, and other working data.</p>

            <blockquote>
                <p>The OS manages virtual memory, which allows programs to work with an address space that can be larger than the physical RAM available.</p>
            </blockquote>

            <p>RAM is much larger than CPU cache, which means it is also slower.</p>

            <p>The difference matters because the CPU can complete many operations compared to the time required to fetch data from the main memory.</p>

            <p>If a program frequently requests data that is not present in the cache the processor may spend significant time <em>stalled</em> while waiting for memory. Imagine the CPU needs a value to perform an addition, but that value is not in any cache:</p>

            <ol>
                <li>The CPU requets the value from RAM.</li>
                <li>The request takes significantly longer than a typical CPU operation.</li>
                <li>The CPU may have to wait for that value before it can continue with depenedent instructions.</li>
            </ol>

            <p>That waiting is called a <strong>CPU stall</strong>. The CPU is not necessarily doing absolutely nothing during this time. It may continue executing other independent instructions if possible.</p>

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

            <p>The operating system helps coordinate movement between storage and memory. We will explore that process later when studying file systems, paging, and I/O. For now, the key idea is that storage provides capacity and persistence, while memory and cache provide speed.</p>

            <blockquote>
                <p>So why can't the CPU just read a file directly?</p>
            </blockquote>

            <p>Imagne a file containing the plain text of <code>10, 20, 30, 40, 50</code>. Those values are stored on your SSD. The CPU cannot simply perform arithmetic on the file while it sits there. Generally, the process looks like this:</p>

            <ol>
                <li><strong>SSD:</strong> the file s stored persistently.</li>
                <li><strong>RAM:</strong> the operating system makes the file's contents available in memory.</li>
                <li><strong>CPU cache:</strong> when the CPU accesses those memory addresses, relevant cache lines may be loaded into cache.</li>
                <li><strong>Registers:</strong> values needed for immediate calculations are loaded into registers.</li>
                <li><strong>CPU:</strong> Instructions operate on the values in registers.</li>
            </ol>

            <blockquote>
                <p>RAM requires electrical power to maintain its contents. Hence why RAM is volatile and loses its stored data.</p>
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

            <p>The variables <code>total</code> and <code>i</code> are used repeatedly. Keeping them close to the CPU improves performance, so they are most likely stored in registers. Frequently called functions and repeatedly accessed variables also benefit from temporal locality.</p>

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

            <blockquote>
                <ul>
                    <li><strong>Temporal locality:</strong> recently accessed data is likely to be accessed again soon. Keeping it in registers or cache can avoid slower memory accesses.</li>
                    <li><strong>Spatial locality:</strong> Nearby memory locations are likely to be accessed soon. Fetching one cache line can bring several neighboring values into cache.</li>
                </ul>
            </blockquote>

            <h2>Why memory access patterns matter</h2>

            <p>Two programs can perform the same number of operations but have very different execution times. Consider a large two-dimensional array:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {largeTwoDimensionalArray}
                </SyntaxHighlighter>
            </div>

            <p>In C, rows are stored next to each other in memory. Traversing row by row follows the memory layout, while traversing column by column jumps between distant locations.</p>

            <p><img className="img-in-reading" src={MemoryLayout} alt="What our example array looks like in memory" /></p>


            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {traversingRowVsColumn}
                </SyntaxHighlighter>
            </div>

            <p>The difference is what each step does to the cache line that was just loaded:</p>

            <p><img className="img-in-reading" src={TraverseRowVsColumn} alt="Comparing traversing a 2D array row by row vs column by column" /></p>

            <p>Both versions read the same number of values. However, the row-by-row version has better spatial locality and produces fewer cache misses. The column-by-column version cannot take advantage of the cache line that was just loaded. After accessing <code>1</code>, the next value is <code>4</code>, which is a whole row away in memory! Now if you are rather large array size, this can produce <em>significantly</em> more cache misses.</p>

            <blockquote>
                <p>The order in which a program accesses data can matter as much as the number of operations it performs. Even though both examples have the same Big O time complexitiy, they can have very different actual execution times because of their memory access patterns.</p>
            </blockquote>

            <p><img className="img-in-reading" src={WhyLoopOrderChangesTheRuntime} alt="Comparing traversing a 2D array row by row vs column by column visualized with two different grid representations in memory" /></p>

            <h2>What happens during a cache miss</h2>

            <p>Suppose the CPU needs a value that is not available in its registers or caches. The processor requests the cache line containing that value from a lower memory level.</p>

            <p>While the data is being retrieved, the CPU may try to execute other independent instructions. Modern processors can rearrange and overlap work to hide some of the delay. However, if later instructions depend on the missing value, execution may have to wait. This delay is called <strong>memory stall</strong>.</p>

            <p>A program with fequent cache misses may therefore use the CPU inefficiently, even when its algorithm appears simple. Adding more CPU cores or increasing clock speed does not automatically solve poor memory-access behavior. However, once the data arrives it can be placed into the cache hierarchy so it can be accessed more quickly next time.</p>

            <blockquote>
                <p>Remember, the CPU generally retrieves an entire cache line, not just the individual value it requested.</p>
            </blockquote>

            <p><img className="img-in-reading" src={MemoryStall} alt="The memory levels reacting to a memory stall" /></p>

            <h3>What are independent and dependent instructions?</h3>

            <p>Imagine the CPU has these instructions:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {traversingRowVsColumn}
                </SyntaxHighlighter>
            </div>

            <p>And suppose the CPU is waiting for <code>a</code> to arrive from RAM. It cannot calculate <code>c</code> until <code>a</code> is available. However, it might be able to work on <code>x + y</code> while waiting. This is just one way modern processors hide some memory latency.</p>

            <blockquote>
                <p>So if that is what an independent instruction is, can you guess what the dependent instruction would be?</p>
            </blockquote>

            <p>Anything the requires another instruction. So if retrieving <code>a</code> takes a long time, then calculating <code>c</code> must wait. This is where memory stalls become a problem.</p>

            <blockquote>
                <p>Modern CPUs use <strong>out-of-order execution</strong> to identify instructions that are ready to execute and exeutes them while other instructiosn are waiting for data. However, the CPU still needs available execution resources, so independent instructions are not guaranteed to execute immediately.</p>
            </blockquote>

            <h2>Multicore CPUs and shared data</h2>

            <p>Each CPU core commonly has private caches, while some lower cache levels may be shared. This intoduces a challenge when multiple cores access the same data.</p>

            <p>Imagine we have a CPU with two cores:</p>

            <ul>
                <li>Core 1 has a cached copy of a variable: <code>count = 10</code></li>
                <li>Core 2 also has a cached copy: <code>count = 10</code></li>
            </ul>

            <p>Now Core 1 changes the value to <code>count = 20</code>. The processor must ensure that both cores do not continue using inconsistent copies indefinitely. Modern processors use <strong>cache-coherence protocols</strong> to coordinate these copies of data across CPU cores. The hardware handles most of this automatically, but shared writes can still be expensive because cache lines may need to move between cores.</p>

            <p>This becomes important in <em>concurrent</em> programs, especially when several threads frequently update nearby memory.</p>

            <blockquote>
                <p>Later on we will talk about <strong>false sharing</strong> - two threads can modify different variables that happen to occupy the same cache line, causing unnecessary cache-coherence traffic.</p>
            </blockquote>

            <h2>Memory capcacity vs. memory speed</h2>

            <p>Developers often focus on how much memory a program uses. Capacity matters because a program cannot exceed the memory available to it. But access speed also matters. A data structure that fits comfortably in cache can behave very differently from one that is much larger.</p>

            <p>For example, repeatedly searching a small <em>lookup table</em> may be extremely fast because the table stays cached. As the table grows, more accesses may need to reach main memory. This can cause performance to degrade even when the algorithm and number of operations remain unchanged.</p>

            <blockquote>
                <p>A <strong>lookup table</strong> is a data structure that stores values so a program can retrieve them quickly instead of calculating or searching for them from scratch every time. Think of it like a dictionary.</p>
            </blockquote>

            <p>Imagine you have a lookup table containing 100 integers. If that table fits comfortably inside the CPU cache, the CPU can access its values very quickly. Now imagine if the table grows to 10 million integers. The program can still perform the exact same lookup operations, but the table is now much larger than the cache. This introduces the usual suspects: cache miss, increase execution time, and increased memory cost.</p>

            <p>The working data used by a program during a period of execution is often called its <strong>working set</strong>. Programs usually perform better when their active working set fits within faster levels of the memory hierarchy.</p>

            <h2>Memory hierarchy in backend systems</h2>

            <p>The memory hierarchy influences many backend workloads.</p>

            <ul>
                <li>Database organize <em>pages</em> and <em>indexes</em> to reduce expensive storage and memory access. <em>In-memory caches</em> attempt to keep frequently requested data closer to the CPU than a database or remote service.</li>
                <ul>
                    <li><strong>Pages:</strong> databases generally read and write data in blocks rather than treating every individual record as a separate storage operation.</li>
                    <li><strong>Indexes:</strong> structures that help locate records without scanning the entire table.</li>
                    <li><strong>In-memory caches:</strong> keep frequently requested data in RAM so the application does not have to repeatedly rerieve it from a database or remote service.</li>
                </ul>
                <li>Data-processing systems often process records in batches because sequential access is usually more efficient than following scattered pointers (our friend <em>spatial locality:</em> when nearby data is accessed together, cache lines can bring in useful neighboring data).</li>
                <li>Data structure choice matters. Arrays and compact hash tables often have better locality than object-heavy structures with many separate allocations.</li>
            </ul>

            <p>This does not mean every application should be manually optimized for CPU caches. Correctness and maintainability still come first. However, when a program processes large amounts of data or operates under strict latency requirements, understanding the memory hierarchy helps explain performance that algorithmic complexity alone cannot.</p>

            <h2>Mental model</h2>

            <p>Think of the memory hierarchy as a desk, a nearby cabinet, and a distant archive.</p>

            <ul>
                <li>The values currently in registers are like items already in your hands.</li>
                <li>Cache contains items placed on the desk because they are likely to be needed soon.</li>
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

/*
AI question for this section

1. Fundamentals
1. Why can't computers use only registers for all program data?
2. What is the primary tradeoff between memory capacity and access speed?
3. Put these in order from fastest to slowest: RAM, L1 cache, persistent storage, registers, L3 cache, L2 cache.
4. What is the difference between volatile and non-volatile memory?

2. CPU caches
5. What is a cache hit, and what is a cache miss?
6. Why are L1, L2, and L3 caches useful instead of having just one cache?
7. Why might a CPU have separate instruction and data caches?
8. What is a cache line, and why doesn't the CPU retrieve just one individual variable?
9. What happens when the CPU cannot find requested data in any cache level?

3. Locality and memory access patterns
10. Explain the difference between temporal and spatial locality.
11. Why can iterating through an array sequentially be faster than accessing its elements randomly?
12. Two algorithms have the same Big-O complexity. Why might one execute significantly faster than the other?
13. Why might a linked list perform worse than an array when traversing a large collection?

4. Multicore processors
14. Why do CPU cores need cache-coherence mechanisms?
15. What happens when two CPU cores cache the same variable and one core modifies it?
16. What is false sharing, and why can it hurt performance?

5. Backend applications
17. Why might an in-memory cache improve the performance of a backend service?
18. Why do data-processing systems often process records in batches?
19. What is a working set, and why does its size matter?
20. Why can two backend applications with identical algorithmic complexity have different memory-related performance?
21. A program's execution time increases significantly as its dataset grows, even though the algorithm and number of operations remain proportional to the dataset size. Explain how the memory hierarchy could contribute.
22. A developer changes a program from using a linked list to an array. Both implementations have the same Big-O traversal complexity. Why might the array perform better?
23. A CPU has multiple cores, each with its own private cache. Two cores frequently modify different variables that happen to occupy the same cache line. Why could this cause a performance problem?
24. A backend service has a very fast CPU but frequently retrieves data from RAM. Why might upgrading to a faster CPU have little impact on its performance?
*/