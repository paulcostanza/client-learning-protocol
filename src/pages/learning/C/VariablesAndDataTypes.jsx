import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function VariablesAndDataTypes() {
    const quizImports = {
        c: () => import('../../../pages/quiz/database/CQuestions.js')
    }

    const basicCTyes = `int process_count = 4;
long total_bytes = 4096;
double cpu_usage = 72.5;
char state = 'R';`

    const checkSize = `printf("int: %zu bytes\\n", sizeof(int));
printf("long: %zu bytes\\n", sizeof(long));`

    const checkSizeOutput = `int: 4 bytes
long: 8 byes`

    return (
        <div className="container">
            <h1>Variables & Data Types</h1>

            <h2>Variables and basic types</h2>

            <p>C is <strong>statically typed</strong>, which means every variable has a declared type.</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {basicCTyes}
                </SyntaxHighlighter>
            </div>

            <p>Common types include...</p>

            <table className='html-table'>
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Used for</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>char</code></td>
                        <td>Character or small integer</td>
                    </tr>
                    <tr>
                        <td><code>int</code></td>
                        <td>General-purpose integer</td>
                    </tr>
                    <tr>
                        <td><code>long</code></td>
                        <td>Larger integer</td>
                    </tr>
                    <tr>
                        <td><code>float</code></td>
                        <td>Single-precision decimal value</td>
                    </tr>
                    <tr>
                        <td><code>double</code></td>
                        <td>Double-precision decimal value</td>
                    </tr>
                </tbody>
            </table>

            <p>The exact size of some C types can vary between platforms. We use <code>sizeof</code> when the size matters:</p>

            <div className="">
                <SyntaxHighlighter language="c" style={tomorrow} className="code-snippet">
                    {checkSize}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="console" style={tomorrow} className="code-snippet">
                    {checkSizeOutput}
                </SyntaxHighlighter>
            </div>

            <p>Here we have <code>uint32_t</code> representing an unsigned 32-bit integer, while <code>int64_t</code> represents a signed 64-bit integer.</p>

            <blockquote>
                <p>What was printed is what the sizes are on my machine. Give it a try and see what yours are!</p>
            </blockquote>


            <hr />

            <h2>Review</h2>

            {/* <div className="">
                            <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                                {recursiveRecipe}
                            </SyntaxHighlighter>
                        </div> */}

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="variables-and-data-types"
            />
        </div>
    )
}