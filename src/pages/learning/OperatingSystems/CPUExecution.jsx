import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import CPUExecutionCycle from '../../../assets/OperatingSystems/CPUExecution/cpu execution cycle.png'
import CompileAddFunctionToDifferentCPUs from '../../../assets/OperatingSystems/CPUExecution/compile add function to different cpus.png'
import Registers from '../../../assets/OperatingSystems/CPUExecution/registers.png'
import FetchDecodeExecute from '../../../assets/OperatingSystems/CPUExecution/fetch decode execute.png'
import AddingExample from '../../../assets/OperatingSystems/CPUExecution/adding example.png'

export default function CPUExecution() {
    const quizImports = {
        operatingSystems: () => import('../../../pages/quiz/database/OperatingSystemsQuestions.js')
    }

    const cFunction = `int add(int first, int second) {
    return first + second;
}`

    const pseudoMachineInstructionExample = `LOAD value from memory
ADD two values
STORE the result
COMPARE two values
JUMP to another instruction`

    const assemblyInstruction = `add eax, ebx`

    const result = `int result = first + second;`

    const simpleCalculation = `// consider the following line of code:
int result = (10 + 20) * 2;`

    const simpleExecution = `Load 10 into register A
Load 20 into register B
Add register A and register B
Store 30 in register A
Multiply register A by 2
Store 60 as the result`

    const simpleLoop = `// Consider the following loop:
for (int i = 0; i < 3; i++) {
    printf("%d\\n", i);
}`

    const loopExecution = `Set i to 0
Compare i with 3
If i is not less than 3, leave the loop
Execute the loop body
Increase i
Jump back to the comparison`

    const simpleConditional = `// consider the following conditional:
if (temperature > 30) {
    status = 1;
} else {
    status = 0;
}`

    const conditionalExecution = `Load temperature
Compare it with 30
Jump to the else block if it is not greater
Set status to 1
Jump past the else block
Set status to 0
Continue execution`

    const functionCall = `int square(int value) {
    return value * value;
}

int result = square(5);`

    const calculate = `int calculate(int first, int second) {
    int sum = first + second;
    return sum * 2;
}

int main(void) {
    return calculate(10, 20);
}`

    return (
        <div className="container">
            <h1>CPU Execution</h1>

            <p>Every program eventually becomes a sequence of instructions executed by the CPU. Whether you write code in Java, Python, Go, or C, the processor does not understand variables, classes, loops, or functions in the way programmers describe them.</p>

            <p>It understands <strong>machine instructions</strong>: small binary commands such as loading a value, adding two numbers, comparing values, or jumping to another instruction. Understanding this execution model gives us the foundation for later topics such as processes, context switching, system calls, and scheduling.</p>

            <p><img className="img-in-reading" src={CPUExecutionCycle} alt="fetch, decode, execute" /></p>

            <h2>From source code to CPU instructions</h2>

            <p>Consider this C function:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {cFunction}
                </SyntaxHighlighter>
            </div>

            <p>To a programmer, this means you just add two integers and return the result. However, the CPU sees something closer to...</p>

            <ul>
                <li>Move the first value into a register</li>
                <li>Move the second value into another register</li>
                <li>Add the two registers</li>
                <li>Store the result</li>
                <li>Return to the caller</li>
            </ul>

            <p>A <strong>compiler</strong> translates high-level code into machine instructions for a specific processor architecture.</p>

            <p><img className="img-in-reading" src={CompileAddFunctionToDifferentCPUs} alt="a compiler will translate code for specific cpu architectures" /></p>

            <p>One source file goes in and two different sets of instructions can come out. Different processor architectures use different instruction sets. A program compiled for an x86-64 processor does not automatically contain the correct instructions for an ARM processor.</p>

            <p>This is why software is often distributed separately for architectures like <code>x86_64</code> and <code>arm64</code>. The source code may be the same, but it must be compiled into the instruction set understood by the target CPU.</p>

            <h2>Instruction</h2>

            <p>An <strong>instruction</strong> is a small operation that the processor knows how to perform. Typical instructions can...</p>

            <ul>
                <li>Move data between registers and memory.</li>
                <li>Perform arithmetic.</li>
                <li>Compare values.</li>
                <li>Change the next instruction to execute.</li>
                <li>Call and return from functions.</li>
            </ul>

            <p>For example, a processor may execute operations conceptually similar to:</p>

            <div className="">
                <SyntaxHighlighter language="assembly" style={tomorrow} className="code-snippet">
                    {pseudoMachineInstructionExample}
                </SyntaxHighlighter>
            </div>

            <p>Real machine instructions are encoded as binary values. Assembly language provides a readable representation of those instructions. An assembly instruction may look like: </p>

            <div className="">
                <SyntaxHighlighter language="assembly" style={tomorrow} className="code-snippet">
                    {assemblyInstruction}
                </SyntaxHighlighter>
            </div>

            <p>At a high level, this tells the CPU to add the value in one register to the value in another.</p>

            <blockquote>
                <p>You do not need to become an assembly programmer. The important point is that every high-level operation eventually becomes one (or more) CPU instructions.</p>
            </blockquote>

            <h2>Registers</h2>

            <blockquote>
                <p>The CPU's working space.</p>
            </blockquote>

            <p><strong>Registers</strong> are small, extremely fast storage locations inside the processor. The CPU uses them to hold values that are needed immediately. For example, while evaluating...</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {result}
                </SyntaxHighlighter>
            </div>

            <p>...the processor may place <code>first</code> and <code>second</code> into registers, perform the addition, and keep the result in another register.</p>

            <p>Registers are much smaller than main memory. A processor may have billions of bytes of RAM available but only a relatively small set of general-purpose registers. Some registers have special roles. This diagram shows where they sit relative to the memory a program uses:</p>

            <p><img className="img-in-reading" src={Registers} alt="high-level overview of how registers generally fit into a CPU" /></p>

            <p>The program counter and stack pointer hold addresses, so they point at memory rather than holding program values. The general-purpose registers hold the values themselves, which is why data has to be loaded in before the CPU can work on it and stored back afterward.</p>

            <h3>Program counter</h3>

            <p>The <strong>program counter</strong> stores the address of the next instruction the CPU should execute.  After most instructions, it advances to the following instruction. A <em>branch</em> or <em>function call</em> can change it to another address.</p>

            <p>On different architectures, it may also be called the <em>instruction pointer</em>.</p>

            <h3>Stack pointer</h3>

            <p>The <strong>stack pointer</strong> tracks the current top of the program's stack. The <strong>stack</strong> is used for function calls, local variables, return addresses, and temporary values.</p>

            <h3>General-purpose registers</h3>

            <p>These registers hold values used during calculations, address manipulation, function calls, and data movement.</p>

            <p>The exact register names and responsibilities depend on the processor architecture.</p>

            <h2>The instruction cycle</h2>

            <p>At a simplified level, the CPU repeatedly preforms these three steps:</p>

            <p><img className="img-in-reading" src={FetchDecodeExecute} alt="what the CPU does billions of times per second" /></p>

            <p>Nothing else drives execution forward: the CPU finishes one instruction, advances the program counter, and begins agains, billions of times per second.</p>

            <h3>Fetch</h3>

            <p>The CPU uses the program counter to locate the next instruction. The instruction is retrieved and brought into the processor.</p>

            <h3>Decode</h3>

            <p>The CPU determines what the instruction means. It identifies the operation and the values or registers involved. For example, the instruction may request an addition, comparison, data transfer, or jump.</p>

            <h3>Execute</h3>

            <p>The processor performs the requested operation. It can be many possibilites, including updating a register, reading data, writing data, or changing the program counter. After the instruction completes, the cycle begins again.</p>

            <p>Modern processors perform these steps in far more sophisticated ways. They may overlap multiple instructions, execute some operations in parallel, and predict which branch a program will take. However, the fetch-decode-execution model remains a useful foundation.</p>

            <h2>Simple calculation example</h2>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {simpleCalculation}
                </SyntaxHighlighter>
            </div>

            <p>A simple execution might look like this:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {simpleExecution}
                </SyntaxHighlighter>
            </div>

            <p>The CPU does not understand the full expression as one high-level idea. The compiler converts it into smaller operations supported by the processor. The compiler may also optimize the expression and directly produce the value <code>60</code> because the result can be calculated during compilation.</p>

            <blockquote>
                <p>This is a very important distinction: the <strong>source code</strong> describes what the program should do while the <code>compiler</code> decides which machine instructions should perform it.</p>
            </blockquote>

            <p><img className="img-in-reading" src={AddingExample} alt="how registers work when adding two numbers together" /></p>

            <h2>How loops execute</h2>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {simpleLoop}
                </SyntaxHighlighter>
            </div>

            <p>At a high level, the processor repeatedly performs these operations:</p>

            <div className="">
                <SyntaxHighlighter language="assembly" style={tomorrow} className="code-snippet">
                    {loopExecution}
                </SyntaxHighlighter>
            </div>

            <p>The loop depends on <strong>branch instruction</strong>. A branch changes the program counter so that execution continues from a different instruction.</p>

            <p>Without branches, the CPU would only execute instructions in a straight line. Branches make conditionals, loops, function calls, and error handling possible.</p>

            <h2>Conditional execution</h2>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {simpleConditional}
                </SyntaxHighlighter>
            </div>

            <p>A simplified instruction flow would be:</p>

            <div className="">
                <SyntaxHighlighter language="assembly" style={tomorrow} className="code-snippet">
                    {conditionalExecution}
                </SyntaxHighlighter>
            </div>

            <p>The comparison updates internal CPU state, commonly represented through condition flags. A later branch instruction checks flags and decides which instruction should execute next.</p>

            <p>This is how familiar control-flow constructs are implemented using lower-level operations.</p>

            <h2>Function calss</h2>

            <p>A function call temporarily changes the flow of execution.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {functionCall}
                </SyntaxHighlighter>
            </div>

            <p>The program must pass the argument, move execution to the <code>square</code> function, and later return to the instruction after the call. Pretty standard stuff, right? Well, a simplified flow looks like this:</p>

            <ol>
                <li>Place the argument where the function expects it.</li>
                <li>Remember the return location.</li>
                <li>Jump to the function.</li>
                <li>Execute the function instructions.</li>
                <li>Place the return value where the caller expects it.</li>
                <li>Jump back to the saved location.</li>
            </ol>

            <p>Both <em>jumps</em> in that sequence are just <em>writes</em> to the program counter. The one piece of information that makes the second jump possible is the return location saved in the second step, which is why a corrupted return address turns into a program that resumes somewhere it was never supposed to go.</p>

            <p>Function arguments and return values are often passed through registers. The stack may be used when there are too many arguments, when local variables need storage, or when registers must be preserved.</p>

            <p>The rules describing how functions pass arguments and return values are called a <strong>calling convention</strong>. Compilers follow the platform's calling convention so that independently compiled code can work together.</p>

            <h2>CPU clock and execution speed</h2>

            <p>Processors operate using a clock. A CPU advertixed at 3 GHz experiences approximately three billion cycles per second. However, this does not mean it executes exactly three billion program instructions per second.</p>

            <p>Some instructions require more work than others. Memory access can delay execution, while modern processors may complete parts of severval instructions during the same cycle. Performance depends on many factors, including...</p>

            <ul>
                <li>The number and type of instructions.</li>
                <li>How often the CPU waits for data.</li>
                <li>Branch prediction.</li>
                <li>Compiler optimizations.</li>
                <li>The processor architecture.</li>
            </ul>

            <p>This is why clock speed alone is not enough to compare two CPUs or predict how fast a program will run. Even if you have two processor running at the same GHz, one can complete the same workload <em>substantially</em> faster because of different instruction costs, memory stalls, parallel execution, branch prediction, and architecture.</p>

            <blockquote>
                <p>Clock frequency counts cycles, not completed program instructions. Performance can also depend on the instruction mix, data availability, overlapping or parrallel work, branch prediction, compiler optimization, and processor architecture.</p>
            </blockquote>

            <h2>One CPU, many programs</h2>

            <p>The CPU only executes the instructions currently assigned to it.</p>

            <p>When several applications are running, the operating system decides which process or thread should use each CPU core. The processor may execute instructions from one program, pause it, execute instructions from another program, and later return to the first. To resume a program correctly, the OS must preserve its execution state, including values such as the program counter and registers.</p>

            <blockquote>
                <p>We'll dive more into this mechanism later when discussing processes, scheduling, and context switching. For now, remember that the CPU executes instructions, while the OS controls which program's instructions it should execute.</p>
            </blockquote>

            <h2>Inspecting compiler-generated instructions</h2>

            <p>Create a file named <code>calculation.c</code>:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {calculate}
                </SyntaxHighlighter>
            </div>

            <p>Let's look at your compiler constructions when you compile your program! Remember, the exact instructions that are created depend on your CPU architecture and compiler.</p>

            <ul>
                <li>Compile it as normal: <code>gcc -Wall -Wextra -g calculation.c -o calculation</code></li>
                <li>You can view the generated assembly: <code>gcc -S calculation.c -o calculation.s</code></li>
                <li>Then open the file: <code>less calculation.s</code></li>
                <li>You can also inspect the final executable with: <code>objdump -d calculation</code></li>
            </ul>

            <p>Even though the output may initially look unfamiliar, try to identify...</p>

            <ul>
                <li>the <code>main</code> function</li>
                <li>the <code>calculate</code> function</li>
                <li>arithmetic instructions</li>
                <li>a function-call instruction</li>
                <li>a return instruction</li>
            </ul>

            <ul>
                <li>We can also compile with optimization enabled: <code>gcc -O2 -S calculation.c -o calculation-optimized.s</code></li>
                <li>Then we can compare the two assembly files: <code>diff calculation.s calculation-optimized.s</code></li>
            </ul>

            <p>The optimized version may contain fewer instructions. The compiler can simplify calculations, remove unnecessary work, or inline a function directly into its caller.</p>

            <p>This demonstrates that the source code and the final instruction sequence are related, but they are not identical.</p>

            <h2>Mental model</h2>

            <p>When a program is running, think of the CPU as repeatedly asking...</p>

            <ul>
                <li>Where is the next instruction?</li>
                <li>What operation does it describe?</li>
                <li>Which values does it need?</li>
                <li>What state should change?</li>
                <li>Which instruction comes next?</li>
            </ul>

            <p>The program counter determines where execution continues. Registers hold the CPU's immediate working data. Instructions perform small operations, and branches change the flow of execution.</p>

            <p>Millions or billions of these small operations combine to create the behavior of an application.</p>

            <hr />

            <h2>Review</h2>

            <p>The CPU executes machine instructions, not high-level source code.</p>

            <p>A compiler translates source code into instructions for a particular processor architecture. These instructions move data, perform calculations, compare values, call functions, and change the flow of execution.</p>

            <p>Registers provide fast storage inside the CPU. The program counter tracks the next instruction, while the stack pointer helps manage function execution.</p>

            <p>At a simplified level, the processor repeatedly fetches, decodes, and executes instructions.</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Execution component</th>
                        <th>Its role</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Program counter</td>
                        <td>Holds the address of the next instruction to execute</td>
                    </tr>
                    <tr>
                        <td>Stack pointer</td>
                        <td>Tracks the current top of the program's stack</td>
                    </tr>
                    <tr>
                        <td>General-purpose register</td>
                        <td>Holds values currently used for calculations or data movement</td>
                    </tr>
                    <tr>
                        <td>Main memory</td>
                        <td>Stores instructions, stack data, heap data, and globals</td>
                    </tr>
                </tbody>
            </table>

            <blockquote>
                <p>A running program is ultimately a changing CPU state driven by a sequence of machine instructions.</p>
            </blockquote>

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="cpu-execution"
            />
        </div>
    )
}