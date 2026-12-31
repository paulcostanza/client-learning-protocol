import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import Dropdown from '../../../Helpers/Dropdown.jsx'

export default function ConnectedComponents() {
    const quizImports = {
        python: () => import('../../../pages/quiz/database/PythonQuestions.js')
    }

    const countIs = `# so the count is...
count = 0
for each node:
    if node is not yet visited:
        flood from node (mark everything reachable as visited)
        count += 1`

    return (
        <div className="container">
            <h1>Connected Components</h1>

            <p>Here we will focus on transferable movement with counting the connected pieces of a graph. The technique is called a <strong>flood</strong>. We start at one node, visit everything reachable from it via BFS or DFS (either one works) and mark every node that you touch as <code>visited</code>.</p>

            <h2>What is a connected component?</h2>

            <p>Let's take an undirected graph. A <strong>connected component</strong> is a maximal set of nodes such that you can reach any node in the set from any other node in the set by walking along the edges. By <em>maximal</em> we mean that the set is as big as it can possibly be. It is fully expanded and as big as you can get. Every single node belongs to one and <em>only</em> one group.</p>

            <p><strong>Lone nodes</strong> would be any nodes that are not connected, and make there own little group of 1.</p>

            <p>Example: We have person A, B, C, and D. Person A is holding hands with person B, and person B is holding hands with person C. All three belong to the same group. You would not stop at A and B and call them a group while ignoring C, because C is connected to them. A general rule is that you need to make the group as big as possible.</p>

            <p>Poor person D is a loser. They stand in the corner alone, they are a lone node.</p>

            <h2>Why maximal forces the algorithm</h2>

            <p>Since each component is maximal, the components <strong>partition</strong> the nodes. This means that every node belongs to exactly one component and the components never overlap. This is what makes the algorithm work. If you start at any node and explore everything reachable for it (the flood) then you will have visited the node's entire component and nothing outside of it. You cannot accidentally leak into another component, because if you reach a node it would be the same component by definition.</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {countIs}
                </SyntaxHighlighter>
            </div>

            <p>Each time the loop finds an unvisited node, that node opens a brand new component, so we count it once and then flood to grab the rest of that component.</p>

            <h2><code>visited</code> is shared for the whole loop</h2>

            <p>The <code>visited</code> set must live <em>outside</em> the <code>for</code> loop and persist across all the floods. It is created once, before the loop, and every flood reads and writes the same set. If you reset <code>visited</code> at the top of each iteration, you would re-walk components you already counted and commically over-count.</p>

            <p><strong>Complexity:</strong> each node is visited once and each edge is examined a constant number of times, so the whole things is...</p>

            <ul>
                <li>Time complexity: <code>O(v + e)</code> for <code>v</code> nodes & <code>e</code> edges</li>
                <li>Space complexity: <code>O(v)</code> for the visited set plus the BFS queue or DFS stack</li>
            </ul>

            <h2>Count components in an adjacency-list graph</h2>

            {/* 
            <p><img className="img-in-reading" src={CPUExecutionCycle} alt="fetch, decode, execute" /></p>
            */}

            <hr />

            <h2>Review</h2>

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="backtracking"
            />
        </div>
    )
}

