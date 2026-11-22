import ReviewQuiz from '../../../components/ReviewQuiz.jsx'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import Dropdown from '../../../Helpers/Dropdown.jsx'

export default function Strings() {
    const quizImports = {
        python: () => import('../../../pages/quiz/database/PythonQuestions.js')
    }

    const wackyString = `wacky = "       hAPpY BIRthdAy!   "
print(wacky.strip().lower().title())`

    const wackyStringOutput = `Happy Birthday!`

    const city = `city = "tokyo"
city.upper()
print(city)

city = city.upper()
print(city)`

    const cityOutput = `tokyo
TOKYO`

    const lettersOnly = `original_string = "Hello123World!6789"
letters_only = "".join([char for char in original_string if char.isalpha()])
print(letters_only)`

    const lettersOnlyOutput = `Helloworld`

    const searchText = `email = "sam@example.com"
 
print("@" in email)               # True
print(email.startswith("admin"))  # False
print(email.endswith(".com"))     # True
print(email.count("m"))           # 3`

    const discount = `if email.endswith(".edu"):
    print("Student discount!")`

    const replace = `review = "I love cats. cats rule."
new = review.replace("cats", "dogs")
print(new)
# I love dogs. dogs rule.`

    const pizzaNight = `words = "  pizza   night ".split()
print(words)
# ['pizza', 'night']`

    const date = `date = "2026-10-04"
parts = date.split("-")
print(parts)
# ['2026', '10', '04']`

    const joinDate = `print("/".join(parts))    # 2026/10/04`

    const isDigitIsAlpha = `print("42".isdigit())     # True
print("4.2".isdigit())    # False
print("abc".isalpha())    # True
print("ab c".isalpha())   # False
print("".isdigit())       # False`

    const reaskLoop = `seats = input("Seats: ")
while not seats.isdigit():
    seats = input("Numbers only: ")
 
seats = int(seats)`

    const openSign = `sign = """+-------------+
|  OPEN 24/7  |
+-------------+"""
print(sign)`

    const openSignOutput = `+-------------+
|  OPEN 24/7  |
+-------------+`

    const greetingsFrom = `city = "Oslo"
card = f"""Greetings from {city}!
Wish you were here."""`

    const lineBreak = `print("Hi\nthere")`

    const lineBreakOutput = `Hi
there`

    return (
        <div className="container">
            <h1>Strings</h1>

            {/* What does a string look like in memory */}

            <h2>Cleaning text with string methods</h2>

            <p>Strings use <code>methods</code>, prebuilt functions that belong to a value. In this case, the string type. Basically, you type your string, or the variable representing the string, add a dot, and then type the method you want to use on the string like so:</p>

            <ul>
                <li><code>strip()</code> removes space from both ends</li>
                <li><code>lower()</code> makes everything lowercase</li>
                <li><code>upper()</code> makes everything uppercase</li>
                <li><code>title()</code> capitalizes the first letter of each word.</li>
            </ul>

            <p>Each method returns a new string, so we can chain them together. The next method works on the results of the one before it:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {wackyString}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="console" style={tomorrow} className="code-snippet">
                    {wackyStringOutput}
                </SyntaxHighlighter>
            </div>

            <h3>Methods return a new string</h3>

            <p>Remember how strings are immutable and can never change in place? Well a method hands back a new string and leaves the original alone.</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow} className="code-snippet">
                    {city}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="console" style={tomorrow} className="code-snippet">
                    {cityOutput}
                </SyntaxHighlighter>
            </div>

            <p>A string method on a line by itself does nothing useful. The new string is created and thrown away, unless it is assigned to a variable or used directly, such as an argument to a function.</p>

            <blockquote>
                <p>A lot of people will get tripped up when reassigning the variable you are performing the method on like in the previous example. That is not <strong>changing</strong> the string, it is <strong>reassigning</strong> it!</p>
            </blockquote>

            {/* Look up how this works in memory */}

            <h2>Searching text</h2>

            <p>Strings have the ability to answer questions about their own text: Is this word in there? Does it start or end a certain way? How many times does somwthing appear?</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {searchText}
                </SyntaxHighlighter>
            </div>

            <ul>
                <li><code>in</code> checks whether one string appears anywhere inside another</li>
                <li><code>startswith()</code> and <code>endwith()</code> check only the beginning or the end</li>
                <li><code>count()</code> returns how many times a piece of text appears</li>
            </ul>

            <blockquote>
                <p><code>in</code> has no dot and parentheses because it is an <strong>operator</strong>, writen between two values, much like <code>==</code>. The other three are all methods.</p>
            </blockquote>

            <p>Everything except <code>count()</code> gives back <code>True</code> or <code>False</code>, so they fit perfectly into <code>if</code> statements: </p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {discount}
                </SyntaxHighlighter>
            </div>

            <blockquote>
                <p>Remember that strings are case-sensitive. When case does not matter, the general rule is to lowercase the string before doing anything.</p>
            </blockquote>

            <h2>Replacing text</h2>

            <p><code>replace()</code> swaps one piece of text for another. Like the cleaning methods, it returns a new string and leaves the original alone. It takes two arguments: the text to find and the text to put in its place. Every match gets swaped, not just the first one.</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {replace}
                </SyntaxHighlighter>
            </div>

            <Dropdown
                preface='Check your understanding: using the example above, what do the following variables represent?'
                questions={['review', 'new']}
                answers={[`"I love cats. cats rule"  \nJust because we used replace() does not mean the original string changed!`, '"I love dogs. dogs rule."']}
            />

            <p>Because <code>replace()</code> returns a string, another <code>replace()</code> can go straight after it. <code>text.prelace("a", "b").replace("c", "d")</code> makes the first swap, then makes the second swap on that result. Chainging works from left to right, and can go on forever.</p>

            <p>When nothing matches, <code>replace()</code> returns the text unchanged. And just like all other string properties, it is case sensitive.</p>

            <h2>Spliiting and joining text</h2>

            <p><code>split()</code> breaks a string into a list of pieces. <code>join()</code> puts them back together by bluding a list of strings into one. Between the two, we can work on the pieces with all the list tools we already know.</p>

            <p>With no argument, <code>split()</code> breaks the text wherever there are spaces, tabs, or line breaks, and ignores any extras.</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {pizzaNight}
                </SyntaxHighlighter>
            </div>

            <p>Pass a string to split on something else instead:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {date}
                </SyntaxHighlighter>
            </div>

            <p>The string before the dot is the glue that goes between the items:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {joinDate}
                </SyntaxHighlighter>
            </div>

            <ul>
                <li><code>"-".join(words)</code> puts a dash between each item</li>
                <li><code>", ".join(words)</code> puts a comma and space between each item</li>
                <li><code>"".join(words)</code> puts nothing, so the items run together</li>
            </ul>

            <blockquote>
                <li><code>join()</code> looks weird because it is a string method, meaning we chain the method to the string. The argument has to be a list.</li>
            </blockquote>

            <h2>Testing text's characters and digits</h2>

            <p>Before a program converts or uses a variable, it can test what kind of text it is. These two methods answer with <code>True</code> and <code>False</code>.</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {isDigitIsAlpha}
                </SyntaxHighlighter>
            </div>

            <ul>
                <li><code>isdigit()</code> is <code>True</code> only when every character is digit</li>
                <li><code>isalpha()</code> is <code>True</code> only when every character is a letter. Even one space or letter makes it <code>False</code></li>
                <li>Both are <code>False</code> for an empty string. So if you use <code>input()</code>, pressing Enter without typing fails the test (if you know, you know)</li>
            </ul>

            {/* move the input thing into the input section */}

            <h2>Testing inside the re-ask loop</h2>

            <p>Put the test in a <code>while</code> loop, with <code>not</code> in front to flip it, and the loop keeps asking for as long as the answer fails:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {reaskLoop}
                </SyntaxHighlighter>
            </div>

            <p><code>int()</code> is safe after the loop, because the loop already guaranteed the answer is all digits.</p>

            <blockquote>
                <p><code>isdigit()</code> also rejects negative numbers and decimals, values such as <code>-5</code> and <code>2.5</code>. That suits counts and menu choices. Handling every kind of bad number is what error handling is for, later in the course.</p>
            </blockquote>

            <h2>Multiline strings</h2>

            <p>A string in single or double quotes has to fit on one line. Three quotes in a row, <code>"""</code>, starts a <strong>multiline string</strong> that keeps every line break and space exactly as typed:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {openSign}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="console" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {openSignOutput}
                </SyntaxHighlighter>
            </div>

            <p>That makes them handy for menus, banners, and anything printed as a block. If you put an <code>f</code> in front then placeholders work as well.</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {greetingsFrom}
                </SyntaxHighlighter>
            </div>

            <h3>Line breaks are characters</h3>

            <p>Each line break is stored in the string as a <strong>newline character</strong>, written as <code>\n</code>. Python prints it as a new line, and we can type it into any string ourselves:</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {lineBreak}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="console" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {lineBreakOutput}
                </SyntaxHighlighter>
            </div>

            <p>A line break right after the opening <code>"""</code> is part of the string too, so the text starts with a <code>\n</code> and prints a blank line first. Start the text right after the opening quotes to avoid it.</p>





            <h2>Quick methods reference sheet</h2>

            <ul>
                <li><code>strip()</code> removes space from both ends</li>
                <li><code>lower()</code> converts string to lowercase</li>
                <li><code>islower()</code> returns a bollean if all characters are lowercase, ignores space, numbers, and symbols</li>
                <li><code>upper()</code> makes everything uppercase</li>
                <li><code>title()</code> capitalizes the first letter of each word.</li>
                <li><code>isalpha()</code> returns a boolean if all characters are letters</li>
                <li><code>isalnum()</code> returns a bollean if all characters are alphanumeric (a-z, A-Z, 0-9)</li>
                <li><code>startswith()</code> checks if string starts with argument</li>
                <li><code>endwith()</code> checks if string ends with argument</li>
                <li><code>count()</code> returns how many times a piece of text appears</li>
                <li><code>replace()</code> replaces the strings text in the first argument with the string of the second argument</li>
            </ul>

            <h2>Quick tricks</h2>

            <p>Grab only the letters from a string with list concatenation</p>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {lettersOnly}
                </SyntaxHighlighter>
            </div>

            <div className="">
                <SyntaxHighlighter language="python" style={tomorrow}
                    wrapLines={true} className=" code-snippet">
                    {lettersOnlyOutput}
                </SyntaxHighlighter>
            </div>

            <hr />

            <h2>Review</h2>

            <ReviewQuiz
                quizImports={quizImports}
                subcategory="strings"
            />
        </div>
    )
}

// Multiple choice questions

// 1.) replace() matches text, not whole words, so a match hiding inside a longer word gets swapped too:

// print("cat category".replace("cat", "dog"))
// # dog dogegory
// Pick search text that cannot hide inside other words.

// 2.) What does this print?

// python

// name = "  sam "
// name.strip()
// print(name == "sam")

// An AttributeError, because strings have no strip()
// False
// True
// sam

// strip() returns a new string, and this code throws it away. name still has its spaces, so it does not equal "sam".That needs the result kept first: name = name.strip().

// 3.) What does "banana".count("an") return?

// 3
// 2
// 1
// True

// Look closely: b-an-an-a. "an" appears twice.

// 4.) print("cat category".replace("cat", "dog"))

// dog category
// dog dog
// dog dogegory
// cat category

// replace() matches text, not whole words, so the cat inside category gets swapped too.

// 5.) Which answers make answer.isdigit() return True? Pick all that apply.

// (select multiple)

// "4.2"
// ""
// "007"
// "42"

// Leading zeros are still digits, so this passes. int() would turn it into 7.