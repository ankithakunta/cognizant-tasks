const exercises = [
  {
    id: 1, title: "Hello World Program", cat: "basics",
    objective: "Understand the basic structure of a Java program.",
    instructions: [
      "Create a class named HelloWorld.",
      "Implement the main method.",
      "Use System.out.println() to display the message."
    ],
    code: `<span class="kw">public class</span> <span class="ty">HelloWorld</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">System</span>.out.<span class="fn">println</span>(<span class="st">"Hello, World!"</span>);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Run It</h3>
        <div class="input-row">
          <label>Custom msg:</label>
          <input id="hwMsg" value="Hello, World!" placeholder="Your message"/>
          <button class="run-btn" onclick="helloWorldRun()">Run</button>
        </div>
        <div class="output-box" id="hwOut"></div>`;
      window.helloWorldRun = () => {
        const msg = document.getElementById('hwMsg').value || 'Hello, World!';
        showOutput('hwOut', `> javac HelloWorld.java\n> java HelloWorld\n${msg}`);
      };
    }
  },
  {
    id: 2, title: "Simple Calculator", cat: "basics",
    objective: "Practice arithmetic operations and user input.",
    instructions: [
      "Prompt the user to enter two numbers.",
      "Ask the user to choose an operation.",
      "Display the result of the operation."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">Calculator</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter number 1: "</span>);
        <span class="kw">double</span> a = sc.<span class="fn">nextDouble</span>();
        System.out.<span class="fn">print</span>(<span class="st">"Enter number 2: "</span>);
        <span class="kw">double</span> b = sc.<span class="fn">nextDouble</span>();
        System.out.<span class="fn">print</span>(<span class="st">"Operation (+,-,*,/): "</span>);
        <span class="kw">char</span> op = sc.<span class="fn">next</span>().<span class="fn">charAt</span>(<span class="nu">0</span>);

        <span class="kw">double</span> result = <span class="kw">switch</span> (op) {
            <span class="kw">case</span> <span class="st">'+'</span> -> a + b;
            <span class="kw">case</span> <span class="st">'-'</span> -> a - b;
            <span class="kw">case</span> <span class="st">'*'</span> -> a * b;
            <span class="kw">case</span> <span class="st">'/'</span> -> b != <span class="nu">0</span> ? a / b : <span class="ty">Double</span>.NaN;
            <span class="kw">default</span>  -> <span class="ty">Double</span>.NaN;
        };
        System.out.<span class="fn">println</span>(<span class="st">"Result: "</span> + result);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Try It</h3>
        <div class="input-row">
          <label>Number 1:</label><input id="ca" type="number" value="10"/>
          <label>Number 2:</label><input id="cb" type="number" value="3"/>
          <select id="cop"><option>+</option><option>-</option><option>*</option><option>/</option></select>
          <button class="run-btn" onclick="calcRun()">Calculate</button>
        </div>
        <div class="output-box" id="calcOut"></div>`;
      window.calcRun = () => {
        const a = parseFloat(document.getElementById('ca').value);
        const b = parseFloat(document.getElementById('cb').value);
        const op = document.getElementById('cop').value;
        let r;
        if (op==='+') r=a+b; else if (op==='-') r=a-b;
        else if (op==='*') r=a*b; else r = b!==0 ? a/b : 'Error: Division by zero';
        showOutput('calcOut', `${a} ${op} ${b} = ${r}`);
      };
    }
  },
  {
    id: 3, title: "Even or Odd Checker", cat: "basics",
    objective: "Utilize conditional statements.",
    instructions: [
      "Prompt the user for an integer.",
      "Use the modulus operator % to check divisibility by 2.",
      "Display whether the number is even or odd."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">EvenOdd</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter an integer: "</span>);
        <span class="kw">int</span> n = sc.<span class="fn">nextInt</span>();
        <span class="kw">if</span> (n % <span class="nu">2</span> == <span class="nu">0</span>)
            System.out.<span class="fn">println</span>(n + <span class="st">" is Even"</span>);
        <span class="kw">else</span>
            System.out.<span class="fn">println</span>(n + <span class="st">" is Odd"</span>);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Check a Number</h3>
        <div class="input-row">
          <label>Integer:</label><input id="eoNum" type="number" value="7"/>
          <button class="run-btn" onclick="eoRun()">Check</button>
        </div>
        <div class="output-box" id="eoOut"></div>`;
      window.eoRun = () => {
        const n = parseInt(document.getElementById('eoNum').value);
        showOutput('eoOut', `${n} is ${n%2===0?'Even':'Odd'}`);
      };
    }
  },
  {
    id: 4, title: "Leap Year Checker", cat: "basics",
    objective: "Apply nested conditional logic.",
    instructions: [
      "Prompt the user to enter a year.",
      "A year is a leap year if divisible by 4 but not 100, unless also divisible by 400.",
      "Display the result accordingly."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">LeapYear</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter a year: "</span>);
        <span class="kw">int</span> year = sc.<span class="fn">nextInt</span>();
        <span class="kw">boolean</span> leap = (year % <span class="nu">4</span> == <span class="nu">0</span> &amp;&amp; year % <span class="nu">100</span> != <span class="nu">0</span>)
                     || (year % <span class="nu">400</span> == <span class="nu">0</span>);
        System.out.<span class="fn">println</span>(year + (leap ? <span class="st">" is a Leap Year"</span> : <span class="st">" is NOT a Leap Year"</span>));
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Check a Year</h3>
        <div class="input-row">
          <label>Year:</label><input id="lyYear" type="number" value="2024"/>
          <button class="run-btn" onclick="lyRun()">Check</button>
        </div>
        <div class="output-box" id="lyOut"></div>`;
      window.lyRun = () => {
        const y = parseInt(document.getElementById('lyYear').value);
        const leap = (y%4===0 && y%100!==0) || y%400===0;
        showOutput('lyOut', `${y} ${leap?'is a Leap Year 🗓️':'is NOT a Leap Year'}`);
      };
    }
  },
  {
    id: 5, title: "Multiplication Table", cat: "basics",
    objective: "Implement loops.",
    instructions: [
      "Prompt the user for a number.",
      "Use a for loop to iterate from 1 to 10.",
      "Multiply the input number by the loop counter and display."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">MultiTable</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter a number: "</span>);
        <span class="kw">int</span> n = sc.<span class="fn">nextInt</span>();
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="nu">1</span>; i &lt;= <span class="nu">10</span>; i++) {
            System.out.<span class="fn">printf</span>(<span class="st">"%d x %d = %d%n"</span>, n, i, n * i);
        }
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Generate Table</h3>
        <div class="input-row">
          <label>Number:</label><input id="mtNum" type="number" value="7"/>
          <button class="run-btn" onclick="mtRun()">Generate</button>
        </div>
        <div class="output-box" id="mtOut"></div>`;
      window.mtRun = () => {
        const n = parseInt(document.getElementById('mtNum').value);
        let out = '';
        for(let i=1;i<=10;i++) out += `${n} × ${i} = ${n*i}\n`;
        showOutput('mtOut', out.trim());
      };
    }
  },
  {
    id: 6, title: "Data Type Demonstration", cat: "basics",
    objective: "Understand Java's primitive data types.",
    instructions: [
      "Declare variables of types int, float, double, char, and boolean.",
      "Assign appropriate values to each.",
      "Use System.out.println() to display each variable."
    ],
    code: `<span class="kw">public class</span> <span class="ty">DataTypes</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="kw">int</span>     myInt     = <span class="nu">42</span>;
        <span class="kw">float</span>   myFloat   = <span class="nu">3.14f</span>;
        <span class="kw">double</span>  myDouble  = <span class="nu">3.14159265</span>;
        <span class="kw">char</span>    myChar    = <span class="st">'J'</span>;
        <span class="kw">boolean</span> myBool    = <span class="kw">true</span>;

        System.out.<span class="fn">println</span>(<span class="st">"int:     "</span> + myInt);
        System.out.<span class="fn">println</span>(<span class="st">"float:   "</span> + myFloat);
        System.out.<span class="fn">println</span>(<span class="st">"double:  "</span> + myDouble);
        System.out.<span class="fn">println</span>(<span class="st">"char:    "</span> + myChar);
        System.out.<span class="fn">println</span>(<span class="st">"boolean: "</span> + myBool);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Run Demo</h3>
        <div class="input-row"><button class="run-btn" onclick="dtRun()">Show Data Types</button></div>
        <div class="output-box" id="dtOut"></div>`;
      window.dtRun = () => showOutput('dtOut',
        `int:     42\nfloat:   3.14\ndouble:  3.14159265\nchar:    J\nboolean: true`);
    }
  },
  {
    id: 7, title: "Type Casting Example", cat: "basics",
    objective: "Practice type casting between different data types.",
    instructions: [
      "Declare a double variable with a decimal value.",
      "Cast it to an int and display the result.",
      "Declare an int variable and cast it to a double, then display."
    ],
    code: `<span class="kw">public class</span> <span class="ty">TypeCasting</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="cm">// Narrowing cast: double → int</span>
        <span class="kw">double</span> d = <span class="nu">9.99</span>;
        <span class="kw">int</span> i = (<span class="kw">int</span>) d;
        System.out.<span class="fn">println</span>(<span class="st">"double: "</span> + d + <span class="st">" → int: "</span> + i);

        <span class="cm">// Widening cast: int → double</span>
        <span class="kw">int</span> x = <span class="nu">100</span>;
        <span class="kw">double</span> y = x;
        System.out.<span class="fn">println</span>(<span class="st">"int: "</span> + x + <span class="st">" → double: "</span> + y);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Cast Values</h3>
        <div class="input-row">
          <label>Double:</label><input id="tcD" type="number" step="0.01" value="9.99"/>
          <button class="run-btn" onclick="tcRun()">Cast</button>
        </div>
        <div class="output-box" id="tcOut"></div>`;
      window.tcRun = () => {
        const d = parseFloat(document.getElementById('tcD').value);
        const i = Math.trunc(d);
        showOutput('tcOut', `double: ${d} → int: ${i}\nint: ${i} → double: ${i}.0`);
      };
    }
  },
  {
    id: 8, title: "Operator Precedence", cat: "basics",
    objective: "Explore how Java evaluates expressions.",
    instructions: [
      "Write expressions combining multiple operators.",
      "Display the result and explain the order of operations."
    ],
    code: `<span class="kw">public class</span> <span class="ty">OpPrecedence</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="kw">int</span> r1 = <span class="nu">10</span> + <span class="nu">5</span> * <span class="nu">2</span>;           <span class="cm">// 20</span>
        <span class="kw">int</span> r2 = (<span class="nu">10</span> + <span class="nu">5</span>) * <span class="nu">2</span>;         <span class="cm">// 30</span>
        <span class="kw">int</span> r3 = <span class="nu">20</span> / <span class="nu">4</span> + <span class="nu">3</span> * <span class="nu">2</span>;       <span class="cm">// 11</span>
        <span class="kw">int</span> r4 = <span class="nu">2</span> + <span class="nu">3</span> * <span class="nu">4</span> - <span class="nu">1</span>;        <span class="cm">// 13</span>
        System.out.<span class="fn">println</span>(<span class="st">"10+5*2       = "</span> + r1);
        System.out.<span class="fn">println</span>(<span class="st">"(10+5)*2     = "</span> + r2);
        System.out.<span class="fn">println</span>(<span class="st">"20/4 + 3*2   = "</span> + r3);
        System.out.<span class="fn">println</span>(<span class="st">"2+3*4-1      = "</span> + r4);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Evaluate Custom Expression</h3>
        <div class="input-row">
          <label>Expression:</label>
          <input id="opExpr" value="10 + 5 * 2" style="min-width:200px"/>
          <button class="run-btn" onclick="opRun()">Evaluate</button>
        </div>
        <div class="output-box" id="opOut"></div>`;
      window.opRun = () => {
        try {
          const expr = document.getElementById('opExpr').value;
          const result = Function('"use strict"; return (' + expr + ')')();
          showOutput('opOut', `${expr} = ${result}`);
        } catch(e) { showOutput('opOut', 'Invalid expression', true); }
      };
    }
  },
  {
    id: 9, title: "Grade Calculator", cat: "basics",
    objective: "Use conditional statements to determine grades.",
    instructions: [
      "Prompt the user for marks out of 100.",
      "Use if-else statements: 90-100→A, 80-89→B, 70-79→C, 60-69→D, <60→F.",
      "Display the assigned grade."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">GradeCalc</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter marks (0-100): "</span>);
        <span class="kw">int</span> marks = sc.<span class="fn">nextInt</span>();
        <span class="ty">String</span> grade;
        <span class="kw">if</span>      (marks >= <span class="nu">90</span>) grade = <span class="st">"A"</span>;
        <span class="kw">else if</span> (marks >= <span class="nu">80</span>) grade = <span class="st">"B"</span>;
        <span class="kw">else if</span> (marks >= <span class="nu">70</span>) grade = <span class="st">"C"</span>;
        <span class="kw">else if</span> (marks >= <span class="nu">60</span>) grade = <span class="st">"D"</span>;
        <span class="kw">else</span>                  grade = <span class="st">"F"</span>;
        System.out.<span class="fn">println</span>(<span class="st">"Grade: "</span> + grade);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Get Your Grade</h3>
        <div class="input-row">
          <label>Marks:</label><input id="grMarks" type="number" min="0" max="100" value="85"/>
          <button class="run-btn" onclick="grRun()">Get Grade</button>
        </div>
        <div class="output-box" id="grOut"></div>`;
      window.grRun = () => {
        const m = parseInt(document.getElementById('grMarks').value);
        const g = m>=90?'A':m>=80?'B':m>=70?'C':m>=60?'D':'F';
        showOutput('grOut', `Marks: ${m}/100 → Grade: ${g}`);
      };
    }
  },
  {
    id: 10, title: "Number Guessing Game", cat: "basics",
    objective: "Implement loops and conditional logic.",
    instructions: [
      "Generate a random number between 1 and 100.",
      "Prompt the user to guess the number.",
      "Provide feedback if the guess is too high or too low.",
      "Continue until the user guesses correctly."
    ],
    code: `<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="ty">GuessingGame</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        <span class="kw">int</span> secret = <span class="kw">new</span> <span class="ty">Random</span>().<span class="fn">nextInt</span>(<span class="nu">100</span>) + <span class="nu">1</span>;
        <span class="kw">int</span> attempts = <span class="nu">0</span>;
        <span class="kw">while</span> (<span class="kw">true</span>) {
            System.out.<span class="fn">print</span>(<span class="st">"Guess (1-100): "</span>);
            <span class="kw">int</span> guess = sc.<span class="fn">nextInt</span>();
            attempts++;
            <span class="kw">if</span>      (guess &lt; secret) System.out.<span class="fn">println</span>(<span class="st">"Too low!"</span>);
            <span class="kw">else if</span> (guess &gt; secret) System.out.<span class="fn">println</span>(<span class="st">"Too high!"</span>);
            <span class="kw">else</span> { System.out.<span class="fn">println</span>(<span class="st">"Correct in "</span> + attempts + <span class="st">" tries!"</span>); <span class="kw">break</span>; }
        }
    }
}`,
    interactive: (panel) => {
      let secret = Math.floor(Math.random()*100)+1, attempts=0, guesses=[];
      panel.innerHTML = `<h3>▶ Play the Game</h3>
        <div class="input-row">
          <label>Guess:</label><input id="ggNum" type="number" min="1" max="100"/>
          <button class="run-btn" onclick="ggGuess()">Guess</button>
          <button class="run-btn" style="background:var(--bg3);color:var(--text2);border:1px solid var(--border)" onclick="ggReset()">New Game</button>
        </div>
        <div class="game-feedback" id="ggFb"></div>
        <div class="guess-history" id="ggHist"></div>`;
      window.ggGuess = () => {
        const g = parseInt(document.getElementById('ggNum').value);
        if(!g||g<1||g>100) return;
        attempts++;
        guesses.push(g);
        document.getElementById('ggHist').innerHTML = guesses.map(x=>`<span class="guess-tag">${x}</span>`).join('');
        const fb = document.getElementById('ggFb');
        fb.className = 'game-feedback show';
        if(g<secret) { fb.className+=' low'; fb.textContent = `📉 Too low! (Attempt ${attempts})`; }
        else if(g>secret) { fb.className+=' high'; fb.textContent = `📈 Too high! (Attempt ${attempts})`; }
        else { fb.className+=' correct'; fb.textContent = `🎉 Correct! The number was ${secret}. You got it in ${attempts} attempt(s)!`; }
      };
      window.ggReset = () => { secret=Math.floor(Math.random()*100)+1; attempts=0; guesses=[];
        document.getElementById('ggFb').className='game-feedback';
        document.getElementById('ggHist').innerHTML=''; };
    }
  },
  {
    id: 11, title: "Factorial Calculator", cat: "basics",
    objective: "Use loops to perform repetitive calculations.",
    instructions: [
      "Prompt the user for a non-negative integer.",
      "Use a for loop to calculate the factorial.",
      "Display the result."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">Factorial</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter a non-negative integer: "</span>);
        <span class="kw">int</span> n = sc.<span class="fn">nextInt</span>();
        <span class="kw">long</span> fact = <span class="nu">1</span>;
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="nu">2</span>; i &lt;= n; i++) fact *= i;
        System.out.<span class="fn">println</span>(n + <span class="st">"! = "</span> + fact);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Calculate Factorial</h3>
        <div class="input-row">
          <label>n =</label><input id="facN" type="number" min="0" max="20" value="5"/>
          <button class="run-btn" onclick="facRun()">Calculate</button>
        </div>
        <div class="output-box" id="facOut"></div>`;
      window.facRun = () => {
        const n = parseInt(document.getElementById('facN').value);
        let f=1n; for(let i=2n;i<=BigInt(n);i++) f*=i;
        showOutput('facOut', `${n}! = ${f}`);
      };
    }
  },
  {
    id: 12, title: "Method Overloading", cat: "basics",
    objective: "Understand method overloading in Java.",
    instructions: [
      "Define methods named add accepting: two ints, two doubles, three ints.",
      "Each method returns the sum of its parameters.",
      "Call each method and display results."
    ],
    code: `<span class="kw">public class</span> <span class="ty">Overloading</span> {
    <span class="kw">static int</span>    <span class="fn">add</span>(<span class="kw">int</span> a, <span class="kw">int</span> b)             { <span class="kw">return</span> a + b; }
    <span class="kw">static double</span> <span class="fn">add</span>(<span class="kw">double</span> a, <span class="kw">double</span> b)       { <span class="kw">return</span> a + b; }
    <span class="kw">static int</span>    <span class="fn">add</span>(<span class="kw">int</span> a, <span class="kw">int</span> b, <span class="kw">int</span> c)     { <span class="kw">return</span> a + b + c; }

    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        System.out.<span class="fn">println</span>(<span class="fn">add</span>(<span class="nu">3</span>, <span class="nu">4</span>));           <span class="cm">// 7</span>
        System.out.<span class="fn">println</span>(<span class="fn">add</span>(<span class="nu">1.5</span>, <span class="nu">2.5</span>));       <span class="cm">// 4.0</span>
        System.out.<span class="fn">println</span>(<span class="fn">add</span>(<span class="nu">1</span>, <span class="nu">2</span>, <span class="nu">3</span>));         <span class="cm">// 6</span>
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Test Overloaded add()</h3>
        <div class="input-row"><label>a:</label><input id="ola" type="number" value="3"/> <label>b:</label><input id="olb" type="number" value="4"/> <label>c (opt):</label><input id="olc" type="number" placeholder="optional"/></div>
        <div class="input-row"><button class="run-btn" onclick="olRun()">Call add()</button></div>
        <div class="output-box" id="olOut"></div>`;
      window.olRun = () => {
        const a=parseFloat(document.getElementById('ola').value),
              b=parseFloat(document.getElementById('olb').value),
              c=document.getElementById('olc').value;
        let out = `add(int, int): ${Math.trunc(a)+Math.trunc(b)}\nadd(double, double): ${a+b}`;
        if(c!=='') out+=`\nadd(int, int, int): ${Math.trunc(a)+Math.trunc(b)+Math.trunc(parseFloat(c))}`;
        showOutput('olOut', out);
      };
    }
  },
  {
    id: 13, title: "Recursive Fibonacci", cat: "basics",
    objective: "Implement recursion.",
    instructions: [
      "Prompt the user for a positive integer n.",
      "Define a recursive method fibonacci(int n).",
      "Display the nth Fibonacci number."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">Fibonacci</span> {
    <span class="kw">static int</span> <span class="fn">fibonacci</span>(<span class="kw">int</span> n) {
        <span class="kw">if</span> (n &lt;= <span class="nu">1</span>) <span class="kw">return</span> n;
        <span class="kw">return</span> <span class="fn">fibonacci</span>(n - <span class="nu">1</span>) + <span class="fn">fibonacci</span>(n - <span class="nu">2</span>);
    }

    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter n: "</span>);
        <span class="kw">int</span> n = sc.<span class="fn">nextInt</span>();
        System.out.<span class="fn">println</span>(<span class="st">"Fibonacci("</span> + n + <span class="st">") = "</span> + <span class="fn">fibonacci</span>(n));
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Fibonacci(n)</h3>
        <div class="input-row"><label>n =</label><input id="fibN" type="number" min="0" max="40" value="10"/>
        <button class="run-btn" onclick="fibRun()">Calculate</button></div>
        <div class="output-box" id="fibOut"></div>`;
      window.fibRun = () => {
        const n=parseInt(document.getElementById('fibN').value);
        const fib=(x)=>x<=1?x:fib(x-1)+fib(x-2);
        const seq=[]; for(let i=0;i<=n;i++) seq.push(fib(i));
        showOutput('fibOut', `fibonacci(${n}) = ${fib(n)}\n\nSequence: ${seq.join(', ')}`);
      };
    }
  },
  {
    id: 14, title: "Array Sum and Average", cat: "basics",
    objective: "Work with arrays and perform calculations.",
    instructions: [
      "Prompt the user to enter the number of elements.",
      "Read elements into an array.",
      "Calculate and display the sum and average."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">ArrayStats</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Number of elements: "</span>);
        <span class="kw">int</span>[] arr = <span class="kw">new int</span>[sc.<span class="fn">nextInt</span>()];
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="nu">0</span>; i &lt; arr.length; i++) {
            System.out.<span class="fn">print</span>(<span class="st">"Element "</span> + (i+<span class="nu">1</span>) + <span class="st">": "</span>);
            arr[i] = sc.<span class="fn">nextInt</span>();
        }
        <span class="kw">int</span> sum = <span class="nu">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span> x : arr) sum += x;
        System.out.<span class="fn">println</span>(<span class="st">"Sum: "</span> + sum);
        System.out.<span class="fn">println</span>(<span class="st">"Avg: "</span> + (<span class="kw">double</span>) sum / arr.length);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Array Statistics</h3>
        <div class="input-row"><label>Elements:</label><input id="arrVals" value="10 20 30 40 50" style="min-width:220px" placeholder="space-separated numbers"/>
        <button class="run-btn" onclick="arrRun()">Calculate</button></div>
        <div class="output-box" id="arrOut"></div>`;
      window.arrRun = () => {
        const vals = document.getElementById('arrVals').value.trim().split(/\s+/).map(Number).filter(v=>!isNaN(v));
        if(!vals.length) return;
        const sum=vals.reduce((a,b)=>a+b,0);
        showOutput('arrOut', `Array: [${vals.join(', ')}]\nSum: ${sum}\nAverage: ${(sum/vals.length).toFixed(4)}\nMin: ${Math.min(...vals)}\nMax: ${Math.max(...vals)}`);
      };
    }
  },
  {
    id: 15, title: "String Reversal", cat: "basics",
    objective: "Manipulate strings.",
    instructions: [
      "Prompt the user for a string.",
      "Use a loop or StringBuilder to reverse the string.",
      "Display the reversed string."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">ReverseString</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter a string: "</span>);
        <span class="ty">String</span> s = sc.<span class="fn">nextLine</span>();
        <span class="ty">String</span> rev = <span class="kw">new</span> <span class="ty">StringBuilder</span>(s).<span class="fn">reverse</span>().<span class="fn">toString</span>();
        System.out.<span class="fn">println</span>(<span class="st">"Reversed: "</span> + rev);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Reverse a String</h3>
        <div class="input-row"><label>String:</label><input id="revStr" value="Hello, World!"/>
        <button class="run-btn" onclick="revRun()">Reverse</button></div>
        <div class="output-box" id="revOut"></div>`;
      window.revRun = () => {
        const s=document.getElementById('revStr').value;
        showOutput('revOut', `Original: ${s}\nReversed: ${s.split('').reverse().join('')}`);
      };
    }
  },
  {
    id: 16, title: "Palindrome Checker", cat: "basics",
    objective: "Combine string manipulation and conditional logic.",
    instructions: [
      "Prompt the user for a string.",
      "Remove non-alphanumeric characters and convert to lowercase.",
      "Check if the string reads the same forwards and backwards."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">Palindrome</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter a string: "</span>);
        <span class="ty">String</span> s = sc.<span class="fn">nextLine</span>().<span class="fn">replaceAll</span>(<span class="st">"[^a-zA-Z0-9]"</span>, <span class="st">""</span>).<span class="fn">toLowerCase</span>();
        <span class="ty">String</span> rev = <span class="kw">new</span> <span class="ty">StringBuilder</span>(s).<span class="fn">reverse</span>().<span class="fn">toString</span>();
        System.out.<span class="fn">println</span>(s.<span class="fn">equals</span>(rev) ? <span class="st">"Palindrome!"</span> : <span class="st">"Not a palindrome."</span>);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Check Palindrome</h3>
        <div class="input-row"><label>String:</label><input id="palStr" value="A man a plan a canal Panama"/>
        <button class="run-btn" onclick="palRun()">Check</button></div>
        <div class="output-box" id="palOut"></div>`;
      window.palRun = () => {
        const raw=document.getElementById('palStr').value;
        const s=raw.replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
        const r=s.split('').reverse().join('');
        showOutput('palOut', `Cleaned: "${s}"\nReversed: "${r}"\n${s===r?'✅ Palindrome!':'❌ Not a palindrome.'}`);
      };
    }
  },
  {
    id: 17, title: "Class and Object Creation", cat: "oop",
    objective: "Understand classes and objects.",
    instructions: [
      "Define a Car class with attributes: make, model, year.",
      "Implement displayDetails() to print car information.",
      "Create Car objects and call the method."
    ],
    code: `<span class="kw">public class</span> <span class="ty">Car</span> {
    <span class="ty">String</span> make, model;
    <span class="kw">int</span> year;

    <span class="ty">Car</span>(<span class="ty">String</span> make, <span class="ty">String</span> model, <span class="kw">int</span> year) {
        <span class="kw">this</span>.make = make; <span class="kw">this</span>.model = model; <span class="kw">this</span>.year = year;
    }

    <span class="kw">void</span> <span class="fn">displayDetails</span>() {
        System.out.<span class="fn">println</span>(year + <span class="st">" "</span> + make + <span class="st">" "</span> + model);
    }

    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Car</span> c1 = <span class="kw">new</span> <span class="ty">Car</span>(<span class="st">"Toyota"</span>, <span class="st">"Camry"</span>, <span class="nu">2023</span>);
        <span class="ty">Car</span> c2 = <span class="kw">new</span> <span class="ty">Car</span>(<span class="st">"Honda"</span>, <span class="st">"Civic"</span>, <span class="nu">2022</span>);
        c1.<span class="fn">displayDetails</span>();
        c2.<span class="fn">displayDetails</span>();
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Create a Car</h3>
        <div class="input-row"><label>Make:</label><input id="cMake" value="Toyota"/> <label>Model:</label><input id="cModel" value="Camry"/> <label>Year:</label><input id="cYear" type="number" value="2024"/></div>
        <div class="input-row"><button class="run-btn" onclick="carRun()">Create Object</button></div>
        <div class="output-box" id="carOut"></div>`;
      let cars=[];
      window.carRun = () => {
        const mk=document.getElementById('cMake').value, mo=document.getElementById('cModel').value, y=document.getElementById('cYear').value;
        cars.push(`${y} ${mk} ${mo}`);
        showOutput('carOut', cars.map((c,i)=>`Car[${i+1}]: ${c}`).join('\n'));
      };
    }
  },
  {
    id: 18, title: "Inheritance Example", cat: "oop",
    objective: "Implement inheritance.",
    instructions: [
      "Animal class has a makeSound() method.",
      "Dog class overrides makeSound() to print 'Bark'.",
      "Instantiate both classes and call their methods."
    ],
    code: `<span class="kw">class</span> <span class="ty">Animal</span> {
    <span class="kw">void</span> <span class="fn">makeSound</span>() {
        System.out.<span class="fn">println</span>(<span class="st">"Some generic animal sound"</span>);
    }
}

<span class="kw">class</span> <span class="ty">Dog</span> <span class="kw">extends</span> <span class="ty">Animal</span> {
    <span class="cn">@Override</span>
    <span class="kw">void</span> <span class="fn">makeSound</span>() {
        System.out.<span class="fn">println</span>(<span class="st">"Bark!"</span>);
    }
}

<span class="kw">public class</span> <span class="ty">InheritanceDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Animal</span> a = <span class="kw">new</span> <span class="ty">Animal</span>();
        <span class="ty">Dog</span>    d = <span class="kw">new</span> <span class="ty">Dog</span>();
        a.<span class="fn">makeSound</span>();   <span class="cm">// Some generic animal sound</span>
        d.<span class="fn">makeSound</span>();   <span class="cm">// Bark!</span>
    }
}`,
    interactive: (panel) => {
      const sounds = {Animal:'Some generic animal sound 🔊', Dog:'Bark! 🐕', Cat:'Meow! 🐈', Cow:'Moo! 🐄'};
      panel.innerHTML = `<h3>▶ Call makeSound()</h3>
        <div class="input-row"><label>Class:</label>
        <select id="inhCls">${Object.keys(sounds).map(k=>`<option>${k}</option>`).join('')}</select>
        <button class="run-btn" onclick="inhRun()">makeSound()</button></div>
        <div class="output-box" id="inhOut"></div>`;
      window.inhRun = () => {
        const cls=document.getElementById('inhCls').value;
        showOutput('inhOut', `new ${cls}().makeSound();\n→ ${sounds[cls]}`);
      };
    }
  },
  {
    id: 19, title: "Interface Implementation", cat: "oop",
    objective: "Use interfaces in Java.",
    instructions: [
      "Define interface Playable with a method play().",
      "Implement it in classes Guitar and Piano.",
      "Each class provides its own play() implementation."
    ],
    code: `<span class="kw">interface</span> <span class="ty">Playable</span> {
    <span class="kw">void</span> <span class="fn">play</span>();
}

<span class="kw">class</span> <span class="ty">Guitar</span> <span class="kw">implements</span> <span class="ty">Playable</span> {
    <span class="kw">public void</span> <span class="fn">play</span>() {
        System.out.<span class="fn">println</span>(<span class="st">"🎸 Strumming the guitar!"</span>);
    }
}

<span class="kw">class</span> <span class="ty">Piano</span> <span class="kw">implements</span> <span class="ty">Playable</span> {
    <span class="kw">public void</span> <span class="fn">play</span>() {
        System.out.<span class="fn">println</span>(<span class="st">"🎹 Playing the piano!"</span>);
    }
}`,
    interactive: (panel) => {
      const plays = {Guitar:'🎸 Strumming the guitar!', Piano:'🎹 Playing the piano!', Drums:'🥁 Beating the drums!', Violin:'🎻 Bowing the violin!'};
      panel.innerHTML = `<h3>▶ Play an Instrument</h3>
        <div class="input-row"><label>Instrument:</label>
        <select id="intInst">${Object.keys(plays).map(k=>`<option>${k}</option>`).join('')}</select>
        <button class="run-btn" onclick="intRun()">play()</button></div>
        <div class="output-box" id="intOut"></div>`;
      window.intRun = () => {
        const i=document.getElementById('intInst').value;
        showOutput('intOut', `Playable p = new ${i}();\np.play();\n→ ${plays[i]}`);
      };
    }
  },
  {
    id: 20, title: "Try-Catch Example", cat: "basics",
    objective: "Handle exceptions gracefully.",
    instructions: [
      "Prompt the user for two integers.",
      "Attempt to divide the first by the second.",
      "Catch ArithmeticException and display an appropriate message."
    ],
    code: `<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">TryCatch</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Numerator: "</span>);   <span class="kw">int</span> a = sc.<span class="fn">nextInt</span>();
        System.out.<span class="fn">print</span>(<span class="st">"Denominator: "</span>); <span class="kw">int</span> b = sc.<span class="fn">nextInt</span>();
        <span class="kw">try</span> {
            <span class="kw">int</span> result = a / b;
            System.out.<span class="fn">println</span>(<span class="st">"Result: "</span> + result);
        } <span class="kw">catch</span> (<span class="ty">ArithmeticException</span> e) {
            System.out.<span class="fn">println</span>(<span class="st">"Error: Cannot divide by zero!"</span>);
        }
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Test Division</h3>
        <div class="input-row"><label>Numerator:</label><input id="tcNum" type="number" value="10"/> <label>Denominator:</label><input id="tcDen" type="number" value="0"/>
        <button class="run-btn" onclick="tcDivRun()">Divide</button></div>
        <div class="output-box" id="tcDivOut"></div>`;
      window.tcDivRun = () => {
        const a=parseInt(document.getElementById('tcNum').value), b=parseInt(document.getElementById('tcDen').value);
        if(b===0) showOutput('tcDivOut', 'ArithmeticException caught!\nError: Cannot divide by zero! ⚠️', true);
        else showOutput('tcDivOut', `${a} / ${b} = ${Math.trunc(a/b)} (integer division)`);
      };
    }
  },
  {
    id: 21, title: "Custom Exception", cat: "oop",
    objective: "Create and use custom exceptions.",
    instructions: [
      "Define a custom exception InvalidAgeException.",
      "Throw it if user's age is less than 18.",
      "Catch the exception and display a message."
    ],
    code: `<span class="kw">class</span> <span class="ty">InvalidAgeException</span> <span class="kw">extends</span> <span class="ty">Exception</span> {
    <span class="ty">InvalidAgeException</span>(<span class="ty">String</span> msg) { <span class="kw">super</span>(msg); }
}

<span class="kw">public class</span> <span class="ty">CustomException</span> {
    <span class="kw">static void</span> <span class="fn">validateAge</span>(<span class="kw">int</span> age) <span class="kw">throws</span> <span class="ty">InvalidAgeException</span> {
        <span class="kw">if</span> (age &lt; <span class="nu">18</span>) <span class="kw">throw new</span> <span class="ty">InvalidAgeException</span>(
            <span class="st">"Age "</span> + age + <span class="st">" is too young. Must be ≥ 18."</span>);
        System.out.<span class="fn">println</span>(<span class="st">"Age "</span> + age + <span class="st">" is valid."</span>);
    }
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="kw">try</span> { <span class="fn">validateAge</span>(<span class="nu">15</span>); }
        <span class="kw">catch</span> (<span class="ty">InvalidAgeException</span> e) { System.out.<span class="fn">println</span>(e.<span class="fn">getMessage</span>()); }
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Validate Age</h3>
        <div class="input-row"><label>Age:</label><input id="ceAge" type="number" value="15"/>
        <button class="run-btn" onclick="ceRun()">Validate</button></div>
        <div class="output-box" id="ceOut"></div>`;
      window.ceRun = () => {
        const age=parseInt(document.getElementById('ceAge').value);
        if(age<18) showOutput('ceOut', `InvalidAgeException thrown!\n→ Age ${age} is too young. Must be ≥ 18. ⚠️`, true);
        else showOutput('ceOut', `✅ Age ${age} is valid. Access granted!`);
      };
    }
  },
  {
    id: 22, title: "File Writing", cat: "advanced",
    objective: "Write data to a file.",
    instructions: [
      "Prompt the user for a string.",
      "Write the string to a file named output.txt.",
      "Confirm that the data has been written."
    ],
    code: `<span class="kw">import</span> java.io.*;
<span class="kw">import</span> java.util.Scanner;

<span class="kw">public class</span> <span class="ty">FileWrite</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">IOException</span> {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter text to write: "</span>);
        <span class="ty">String</span> text = sc.<span class="fn">nextLine</span>();

        <span class="kw">try</span> (<span class="ty">BufferedWriter</span> bw = <span class="kw">new</span> <span class="ty">BufferedWriter</span>(
                <span class="kw">new</span> <span class="ty">FileWriter</span>(<span class="st">"output.txt"</span>))) {
            bw.<span class="fn">write</span>(text);
        }
        System.out.<span class="fn">println</span>(<span class="st">"Written to output.txt successfully!"</span>);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Simulate File Write</h3>
        <div class="input-row"><label>Text:</label><input id="fwText" value="Hello from Java!" style="min-width:240px"/>
        <button class="run-btn" onclick="fwRun()">Write to File</button></div>
        <div class="output-box" id="fwOut"></div>`;
      window.fwRun = () => {
        const t=document.getElementById('fwText').value;
        localStorage.setItem('javaOutputTxt', t);
        showOutput('fwOut', `Writing to output.txt...\n> BufferedWriter opened\n> "${t}" written\n> File closed\n✅ Written to output.txt successfully!`);
      };
    }
  },
  {
    id: 23, title: "File Reading", cat: "advanced",
    objective: "Read data from a file.",
    instructions: [
      "Open output.txt for reading.",
      "Read each line and display it on the console."
    ],
    code: `<span class="kw">import</span> java.io.*;

<span class="kw">public class</span> <span class="ty">FileRead</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">IOException</span> {
        <span class="kw">try</span> (<span class="ty">BufferedReader</span> br = <span class="kw">new</span> <span class="ty">BufferedReader</span>(
                <span class="kw">new</span> <span class="ty">FileReader</span>(<span class="st">"output.txt"</span>))) {
            <span class="ty">String</span> line;
            <span class="kw">while</span> ((line = br.<span class="fn">readLine</span>()) != <span class="kw">null</span>)
                System.out.<span class="fn">println</span>(line);
        }
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Simulate File Read</h3>
        <div class="input-row"><button class="run-btn" onclick="frRun()">Read output.txt</button></div>
        <div class="output-box" id="frOut"></div>`;
      window.frRun = () => {
        const t = localStorage.getItem('javaOutputTxt');
        if(t) showOutput('frOut', `Reading output.txt...\n─────────────────\n${t}\n─────────────────\n✅ Done reading.`);
        else showOutput('frOut', 'FileNotFoundException: output.txt not found.\nTip: Run Exercise 22 first to write the file.', true);
      };
    }
  },
  {
    id: 24, title: "ArrayList Example", cat: "collections",
    objective: "Use dynamic arrays.",
    instructions: [
      "Create an ArrayList to store names.",
      "Allow the user to add names to the list.",
      "Display all names entered."
    ],
    code: `<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="ty">ArrayListDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        <span class="ty">List</span>&lt;<span class="ty">String</span>&gt; names = <span class="kw">new</span> <span class="ty">ArrayList</span>&lt;&gt;();
        System.out.<span class="fn">println</span>(<span class="st">"Enter names (blank to stop):"</span>);
        <span class="kw">while</span> (<span class="kw">true</span>) {
            <span class="ty">String</span> name = sc.<span class="fn">nextLine</span>();
            <span class="kw">if</span> (name.<span class="fn">isEmpty</span>()) <span class="kw">break</span>;
            names.<span class="fn">add</span>(name);
        }
        System.out.<span class="fn">println</span>(<span class="st">"Students: "</span> + names);
    }
}`,
    interactive: (panel) => {
      let names=[];
      panel.innerHTML = `<h3>▶ Manage Student List</h3>
        <div class="input-row"><label>Name:</label><input id="alName" placeholder="Enter a name"/>
        <button class="run-btn" onclick="alAdd()">Add</button>
        <button class="run-btn" style="background:var(--red);color:#fff" onclick="alClear()">Clear</button></div>
        <div class="output-box" id="alOut"></div>`;
      window.alAdd = () => {
        const n=document.getElementById('alName').value.trim();
        if(!n) return;
        names.push(n); document.getElementById('alName').value='';
        showOutput('alOut', `ArrayList (size=${names.length}):\n[${names.join(', ')}]`);
      };
      window.alClear = () => { names=[]; showOutput('alOut', 'ArrayList cleared. []'); };
    }
  },
  {
    id: 25, title: "HashMap Example", cat: "collections",
    objective: "Use key-value pairs.",
    instructions: [
      "Create a HashMap with Integer keys and String values.",
      "Allow the user to add entries.",
      "Retrieve and display a name based on an entered ID."
    ],
    code: `<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="ty">HashMapDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">Map</span>&lt;<span class="ty">Integer</span>, <span class="ty">String</span>&gt; map = <span class="kw">new</span> <span class="ty">HashMap</span>&lt;&gt;();
        map.<span class="fn">put</span>(<span class="nu">101</span>, <span class="st">"Alice"</span>);
        map.<span class="fn">put</span>(<span class="nu">102</span>, <span class="st">"Bob"</span>);
        map.<span class="fn">put</span>(<span class="nu">103</span>, <span class="st">"Charlie"</span>);

        <span class="ty">Scanner</span> sc = <span class="kw">new</span> <span class="ty">Scanner</span>(System.in);
        System.out.<span class="fn">print</span>(<span class="st">"Enter student ID: "</span>);
        <span class="kw">int</span> id = sc.<span class="fn">nextInt</span>();
        System.out.<span class="fn">println</span>(map.<span class="fn">getOrDefault</span>(id, <span class="st">"Not found"</span>));
    }
}`,
    interactive: (panel) => {
      let map={101:'Alice',102:'Bob',103:'Charlie'};
      panel.innerHTML = `<h3>▶ Student ID Lookup</h3>
        <div class="input-row"><label>ID:</label><input id="hmId" type="number" placeholder="e.g. 101"/> <label>Name:</label><input id="hmName" placeholder="e.g. Alice"/>
        <button class="run-btn" onclick="hmAdd()">Add Entry</button></div>
        <div class="input-row"><label>Lookup ID:</label><input id="hmLookup" type="number" value="101"/>
        <button class="run-btn" onclick="hmGet()">Lookup</button></div>
        <div class="output-box" id="hmOut"></div>`;
      window.hmAdd = () => {
        const id=parseInt(document.getElementById('hmId').value), nm=document.getElementById('hmName').value.trim();
        if(!id||!nm) return; map[id]=nm;
        showOutput('hmOut', `Added: {${id}: "${nm}"}\nMap: {${Object.entries(map).map(([k,v])=>`${k}:"${v}"`).join(', ')}}`);
      };
      window.hmGet = () => {
        const id=parseInt(document.getElementById('hmLookup').value);
        showOutput('hmOut', map[id]?`map.get(${id}) → "${map[id]}" ✅`:`map.get(${id}) → null (Not found) ❌`, !map[id]);
      };
    }
  },
  {
    id: 26, title: "Thread Creation", cat: "advanced",
    objective: "Implement multithreading.",
    instructions: [
      "Define a class that extends Thread or implements Runnable.",
      "In run(), print a message multiple times.",
      "Start both threads and observe the output."
    ],
    code: `<span class="kw">public class</span> <span class="ty">ThreadDemo</span> {
    <span class="kw">static class</span> <span class="ty">MyThread</span> <span class="kw">extends</span> <span class="ty">Thread</span> {
        <span class="ty">String</span> name;
        <span class="ty">MyThread</span>(<span class="ty">String</span> name) { <span class="kw">this</span>.name = name; }
        <span class="kw">public void</span> <span class="fn">run</span>() {
            <span class="kw">for</span> (<span class="kw">int</span> i = <span class="nu">1</span>; i &lt;= <span class="nu">5</span>; i++)
                System.out.<span class="fn">println</span>(name + <span class="st">": step "</span> + i);
        }
    }
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="kw">new</span> <span class="ty">MyThread</span>(<span class="st">"Thread-A"</span>).<span class="fn">start</span>();
        <span class="kw">new</span> <span class="ty">MyThread</span>(<span class="st">"Thread-B"</span>).<span class="fn">start</span>();
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Simulate Threads</h3>
        <div class="input-row"><button class="run-btn" onclick="thrRun()">Start Threads</button></div>
        <div class="output-box" id="thrOut"></div>`;
      window.thrRun = () => {
        const out=document.getElementById('thrOut'); out.className='output-box visible'; out.textContent='';
        const steps=[];
        for(let i=1;i<=5;i++) { steps.push(`Thread-A: step ${i}`); steps.push(`Thread-B: step ${i}`); }
        steps.sort(()=>Math.random()-0.5);
        let idx=0;
        const t=setInterval(()=>{
          if(idx>=steps.length){clearInterval(t);return;}
          out.textContent+=steps[idx++]+'\n'; out.scrollTop=out.scrollHeight;
        },150);
      };
    }
  },
  {
    id: 27, title: "Lambda Expressions", cat: "advanced",
    objective: "Use functional programming features.",
    instructions: [
      "Create a List of strings.",
      "Use Collections.sort() with a lambda to sort the list.",
      "Display the sorted list."
    ],
    code: `<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="ty">LambdaSort</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">List</span>&lt;<span class="ty">String</span>&gt; list = <span class="kw">new</span> <span class="ty">ArrayList</span>&lt;&gt;(
            <span class="ty">Arrays</span>.<span class="fn">asList</span>(<span class="st">"Banana"</span>, <span class="st">"Apple"</span>, <span class="st">"Cherry"</span>, <span class="st">"Date"</span>));

        <span class="cm">// Ascending</span>
        <span class="ty">Collections</span>.<span class="fn">sort</span>(list, (a, b) -> a.<span class="fn">compareTo</span>(b));
        System.out.<span class="fn">println</span>(<span class="st">"Ascending:  "</span> + list);

        <span class="cm">// By length</span>
        list.<span class="fn">sort</span>((a, b) -> <span class="ty">Integer</span>.<span class="fn">compare</span>(a.<span class="fn">length</span>(), b.<span class="fn">length</span>()));
        System.out.<span class="fn">println</span>(<span class="st">"By length:  "</span> + list);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Lambda Sort</h3>
        <div class="input-row"><label>Words:</label><input id="lmWords" value="Banana Apple Cherry Date Elderberry" style="min-width:260px"/>
        <select id="lmSort"><option value="alpha">Alphabetical</option><option value="len">By Length</option><option value="desc">Descending</option></select>
        <button class="run-btn" onclick="lmRun()">Sort</button></div>
        <div class="output-box" id="lmOut"></div>`;
      window.lmRun = () => {
        const words=document.getElementById('lmWords').value.trim().split(/\s+/);
        const mode=document.getElementById('lmSort').value;
        let sorted=[...words];
        if(mode==='alpha') sorted.sort((a,b)=>a.localeCompare(b));
        else if(mode==='len') sorted.sort((a,b)=>a.length-b.length);
        else sorted.sort((a,b)=>b.localeCompare(a));
        showOutput('lmOut', `Original: [${words.join(', ')}]\nSorted:   [${sorted.join(', ')}]`);
      };
    }
  },
  {
    id: 28, title: "Stream API", cat: "advanced",
    objective: "Process collections using streams.",
    instructions: [
      "Create a List of integers.",
      "Use the Stream API to filter even numbers.",
      "Collect and display the result."
    ],
    code: `<span class="kw">import</span> java.util.*;
<span class="kw">import</span> java.util.stream.*;

<span class="kw">public class</span> <span class="ty">StreamDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">List</span>&lt;<span class="ty">Integer</span>&gt; nums = <span class="ty">Arrays</span>.<span class="fn">asList</span>(<span class="nu">1</span>,<span class="nu">2</span>,<span class="nu">3</span>,<span class="nu">4</span>,<span class="nu">5</span>,<span class="nu">6</span>,<span class="nu">7</span>,<span class="nu">8</span>,<span class="nu">9</span>,<span class="nu">10</span>);

        <span class="ty">List</span>&lt;<span class="ty">Integer</span>&gt; evens = nums.<span class="fn">stream</span>()
            .<span class="fn">filter</span>(n -> n % <span class="nu">2</span> == <span class="nu">0</span>)
            .<span class="fn">collect</span>(<span class="ty">Collectors</span>.<span class="fn">toList</span>());

        System.out.<span class="fn">println</span>(<span class="st">"Evens: "</span> + evens);

        <span class="kw">int</span> sum = nums.<span class="fn">stream</span>()
            .<span class="fn">mapToInt</span>(<span class="ty">Integer</span>::intValue)
            .<span class="fn">sum</span>();
        System.out.<span class="fn">println</span>(<span class="st">"Sum:   "</span> + sum);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Stream Operations</h3>
        <div class="input-row"><label>Numbers:</label><input id="stNums" value="1 2 3 4 5 6 7 8 9 10" style="min-width:220px"/>
        <select id="stOp"><option value="even">Filter Evens</option><option value="odd">Filter Odds</option><option value="sq">Map to Squares</option><option value="sum">Reduce (Sum)</option></select>
        <button class="run-btn" onclick="stRun()">Stream</button></div>
        <div class="output-box" id="stOut"></div>`;
      window.stRun = () => {
        const nums=document.getElementById('stNums').value.trim().split(/\s+/).map(Number).filter(v=>!isNaN(v));
        const op=document.getElementById('stOp').value;
        let result, desc;
        if(op==='even'){result=nums.filter(n=>n%2===0);desc='.filter(n -> n % 2 == 0)';}
        else if(op==='odd'){result=nums.filter(n=>n%2!==0);desc='.filter(n -> n % 2 != 0)';}
        else if(op==='sq'){result=nums.map(n=>n*n);desc='.map(n -> n * n)';}
        else{result=nums.reduce((a,b)=>a+b,0);desc='.reduce(0, Integer::sum)';}
        showOutput('stOut', `Input:  [${nums.join(', ')}]\n${desc}\nResult: ${Array.isArray(result)?'['+result.join(', ')+']':result}`);
      };
    }
  },
  {
    id: 29, title: "Records (Java 16+)", cat: "advanced",
    objective: "Use the record keyword for immutable data structures.",
    instructions: [
      "Define a record named Person with name and age.",
      "Create instances and print them.",
      "Filter based on age using Streams."
    ],
    code: `<span class="kw">import</span> java.util.*;
<span class="kw">import</span> java.util.stream.*;

<span class="kw">record</span> <span class="ty">Person</span>(<span class="ty">String</span> name, <span class="kw">int</span> age) {}

<span class="kw">public class</span> <span class="ty">RecordDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        <span class="ty">List</span>&lt;<span class="ty">Person</span>&gt; people = <span class="ty">List</span>.<span class="fn">of</span>(
            <span class="kw">new</span> <span class="ty">Person</span>(<span class="st">"Alice"</span>, <span class="nu">30</span>),
            <span class="kw">new</span> <span class="ty">Person</span>(<span class="st">"Bob"</span>, <span class="nu">17</span>),
            <span class="kw">new</span> <span class="ty">Person</span>(<span class="st">"Charlie"</span>, <span class="nu">25</span>)
        );

        people.<span class="fn">stream</span>()
            .<span class="fn">filter</span>(p -> p.<span class="fn">age</span>() >= <span class="nu">18</span>)
            .<span class="fn">forEach</span>(System.out::<span class="fn">println</span>);
    }
}`,
    interactive: (panel) => {
      let people=[{name:'Alice',age:30},{name:'Bob',age:17},{name:'Charlie',age:25}];
      panel.innerHTML = `<h3>▶ Records Demo</h3>
        <div class="input-row"><label>Name:</label><input id="recName" placeholder="Name"/> <label>Age:</label><input id="recAge" type="number" placeholder="Age"/>
        <button class="run-btn" onclick="recAdd()">Add Person</button></div>
        <div class="input-row"><label>Min Age:</label><input id="recMin" type="number" value="18"/>
        <button class="run-btn" onclick="recFilter()">Filter</button></div>
        <div class="output-box" id="recOut"></div>`;
      window.recAdd = () => {
        const n=document.getElementById('recName').value.trim(), a=parseInt(document.getElementById('recAge').value);
        if(!n||isNaN(a)) return; people.push({name:n,age:a});
        showOutput('recOut', people.map(p=>`Person[name=${p.name}, age=${p.age}]`).join('\n'));
      };
      window.recFilter = () => {
        const min=parseInt(document.getElementById('recMin').value);
        const f=people.filter(p=>p.age>=min);
        showOutput('recOut', `Filtered (age >= ${min}):\n${f.length?f.map(p=>`Person[name=${p.name}, age=${p.age}]`).join('\n'):'(no results)'}`);
      };
    }
  },
  {
    id: 30, title: "Pattern Matching switch (Java 21)", cat: "advanced",
    objective: "Simplify conditional logic with pattern matching.",
    instructions: [
      "Create a method that accepts Object as input.",
      "Use a switch expression to check the object's type.",
      "Print a message based on the object's type."
    ],
    code: `<span class="kw">public class</span> <span class="ty">PatternSwitch</span> {
    <span class="kw">static</span> <span class="ty">String</span> <span class="fn">describe</span>(<span class="ty">Object</span> obj) {
        <span class="kw">return switch</span> (obj) {
            <span class="kw">case</span> <span class="ty">Integer</span> i -> <span class="st">"Integer: "</span> + i;
            <span class="kw">case</span> <span class="ty">String</span>  s -> <span class="st">"String of length "</span> + s.<span class="fn">length</span>();
            <span class="kw">case</span> <span class="ty">Double</span>  d -> <span class="st">"Double: "</span> + d;
            <span class="kw">case null</span>       -> <span class="st">"null value"</span>;
            <span class="kw">default</span>         -> <span class="st">"Unknown: "</span> + obj.<span class="fn">getClass</span>().<span class="fn">getSimpleName</span>();
        };
    }

    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        System.out.<span class="fn">println</span>(<span class="fn">describe</span>(<span class="nu">42</span>));
        System.out.<span class="fn">println</span>(<span class="fn">describe</span>(<span class="st">"Hello"</span>));
        System.out.<span class="fn">println</span>(<span class="fn">describe</span>(<span class="nu">3.14</span>));
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Pattern Match</h3>
        <div class="input-row"><label>Value:</label><input id="pmVal" value="Hello World"/>
        <select id="pmType"><option>String</option><option>Integer</option><option>Double</option><option>null</option></select>
        <button class="run-btn" onclick="pmRun()">Match</button></div>
        <div class="output-box" id="pmOut"></div>`;
      window.pmRun = () => {
        const v=document.getElementById('pmVal').value, t=document.getElementById('pmType').value;
        let desc;
        if(t==='null') desc='null value';
        else if(t==='Integer') desc=`Integer: ${parseInt(v)||0}`;
        else if(t==='Double') desc=`Double: ${parseFloat(v)||0.0}`;
        else desc=`String of length ${v.length}: "${v}"`;
        showOutput('pmOut', `describe(${t==='null'?'null':`(${t}) "${v}"`})\n→ ${desc}`);
      };
    }
  },
  {
    id: 31, title: "Basic JDBC Connection", cat: "advanced",
    objective: "Connect Java with a relational database.",
    instructions: [
      "Set up a database with a students table.",
      "Load JDBC driver, create a connection, execute SELECT, print results."
    ],
    code: `<span class="kw">import</span> java.sql.*;

<span class="kw">public class</span> <span class="ty">JdbcDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">Exception</span> {
        <span class="ty">String</span> url  = <span class="st">"jdbc:mysql://localhost:3306/school"</span>;
        <span class="ty">String</span> user = <span class="st">"root"</span>;
        <span class="ty">String</span> pass = <span class="st">"password"</span>;

        <span class="kw">try</span> (<span class="ty">Connection</span> con = <span class="ty">DriverManager</span>.<span class="fn">getConnection</span>(url, user, pass);
             <span class="ty">Statement</span>  st  = con.<span class="fn">createStatement</span>();
             <span class="ty">ResultSet</span>  rs  = st.<span class="fn">executeQuery</span>(<span class="st">"SELECT * FROM students"</span>)) {
            <span class="kw">while</span> (rs.<span class="fn">next</span>()) {
                System.out.<span class="fn">println</span>(rs.<span class="fn">getInt</span>(<span class="st">"id"</span>) + <span class="st">" | "</span>
                    + rs.<span class="fn">getString</span>(<span class="st">"name"</span>) + <span class="st">" | "</span>
                    + rs.<span class="fn">getInt</span>(<span class="st">"age"</span>));
            }
        }
    }
}`,
    interactive: (panel) => {
      const db=[{id:1,name:'Alice',age:20},{id:2,name:'Bob',age:22},{id:3,name:'Charlie',age:21}];
      panel.innerHTML = `<h3>▶ Simulated DB Query</h3>
        <div class="input-row"><input id="jdbcSQL" value="SELECT * FROM students" style="min-width:280px" placeholder="SQL query"/>
        <button class="run-btn" onclick="jdbcRun()">Execute</button></div>
        <div class="output-box" id="jdbcOut"></div>`;
      window.jdbcRun = () => {
        const sql=document.getElementById('jdbcSQL').value.toLowerCase();
        let out = `Connecting to jdbc:mysql://localhost:3306/school...\n✅ Connected!\n\nExecuting: ${document.getElementById('jdbcSQL').value}\n${'─'.repeat(40)}\n`;
        if(sql.includes('select')) {
          out += `id | name    | age\n${'─'.repeat(25)}\n`;
          db.forEach(r=>out+=`${r.id}  | ${r.name.padEnd(7)} | ${r.age}\n`);
          out += `\n${db.length} row(s) returned.`;
        } else out += 'Query executed successfully. 0 rows returned.';
        showOutput('jdbcOut', out);
      };
    }
  },
  {
    id: 32, title: "Insert and Update JDBC", cat: "advanced",
    objective: "Perform insert/update SQL queries from Java.",
    instructions: [
      "Create a StudentDAO class.",
      "Implement methods to insert new records and update student details.",
      "Use PreparedStatement for parameterized queries."
    ],
    code: `<span class="kw">public class</span> <span class="ty">StudentDAO</span> {
    <span class="kw">private</span> <span class="ty">Connection</span> con;

    <span class="kw">void</span> <span class="fn">insert</span>(<span class="kw">int</span> id, <span class="ty">String</span> name, <span class="kw">int</span> age) <span class="kw">throws</span> <span class="ty">SQLException</span> {
        <span class="ty">String</span> sql = <span class="st">"INSERT INTO students VALUES (?,?,?)"</span>;
        <span class="kw">try</span> (<span class="ty">PreparedStatement</span> ps = con.<span class="fn">prepareStatement</span>(sql)) {
            ps.<span class="fn">setInt</span>(<span class="nu">1</span>, id);
            ps.<span class="fn">setString</span>(<span class="nu">2</span>, name);
            ps.<span class="fn">setInt</span>(<span class="nu">3</span>, age);
            ps.<span class="fn">executeUpdate</span>();
        }
    }

    <span class="kw">void</span> <span class="fn">update</span>(<span class="kw">int</span> id, <span class="ty">String</span> newName) <span class="kw">throws</span> <span class="ty">SQLException</span> {
        <span class="ty">String</span> sql = <span class="st">"UPDATE students SET name=? WHERE id=?"</span>;
        <span class="kw">try</span> (<span class="ty">PreparedStatement</span> ps = con.<span class="fn">prepareStatement</span>(sql)) {
            ps.<span class="fn">setString</span>(<span class="nu">1</span>, newName);
            ps.<span class="fn">setInt</span>(<span class="nu">2</span>, id);
            ps.<span class="fn">executeUpdate</span>();
        }
    }
}`,
    interactive: (panel) => {
      let db={};
      panel.innerHTML = `<h3>▶ DAO Operations</h3>
        <div class="input-row"><label>ID:</label><input id="daoId" type="number" value="4"/> <label>Name:</label><input id="daoName" value="Diana"/> <label>Age:</label><input id="daoAge" type="number" value="23"/>
        <button class="run-btn" onclick="daoInsert()">INSERT</button><button class="run-btn" onclick="daoUpdate()" style="background:var(--accent2)">UPDATE</button></div>
        <div class="output-box" id="daoOut"></div>`;
      window.daoInsert = () => {
        const id=parseInt(document.getElementById('daoId').value), nm=document.getElementById('daoName').value, ag=document.getElementById('daoAge').value;
        db[id]={name:nm,age:ag};
        showOutput('daoOut', `PreparedStatement: INSERT INTO students VALUES (?,?,?)\n  setInt(1, ${id}), setString(2, "${nm}"), setInt(3, ${ag})\n  executeUpdate() → 1 row(s) affected\n\nTable:\n${Object.entries(db).map(([k,v])=>`  ${k} | ${v.name} | ${v.age}`).join('\n')}`);
      };
      window.daoUpdate = () => {
        const id=parseInt(document.getElementById('daoId').value), nm=document.getElementById('daoName').value;
        if(!db[id]) {showOutput('daoOut','No record with that ID to update.', true);return;}
        db[id].name=nm;
        showOutput('daoOut', `PreparedStatement: UPDATE students SET name=? WHERE id=?\n  setString(1, "${nm}"), setInt(2, ${id})\n  executeUpdate() → 1 row(s) affected\n\nTable:\n${Object.entries(db).map(([k,v])=>`  ${k} | ${v.name} | ${v.age}`).join('\n')}`);
      };
    }
  },
  {
    id: 33, title: "Transaction Handling JDBC", cat: "advanced",
    objective: "Use JDBC transactions.",
    instructions: [
      "Create an accounts table with balances.",
      "Implement a transfer method with setAutoCommit(false).",
      "Commit if both debit/credit succeed, else rollback."
    ],
    code: `<span class="kw">public class</span> <span class="ty">TransactionDemo</span> {
    <span class="kw">static void</span> <span class="fn">transfer</span>(<span class="ty">Connection</span> con, <span class="kw">int</span> from, <span class="kw">int</span> to, <span class="kw">double</span> amt)
            <span class="kw">throws</span> <span class="ty">SQLException</span> {
        con.<span class="fn">setAutoCommit</span>(<span class="kw">false</span>);
        <span class="kw">try</span> {
            <span class="cm">// Debit</span>
            <span class="fn">update</span>(con, <span class="st">"UPDATE accounts SET balance=balance-? WHERE id=?"</span>, amt, from);
            <span class="cm">// Credit</span>
            <span class="fn">update</span>(con, <span class="st">"UPDATE accounts SET balance=balance+? WHERE id=?"</span>, amt, to);
            con.<span class="fn">commit</span>();
            System.out.<span class="fn">println</span>(<span class="st">"Transfer successful!"</span>);
        } <span class="kw">catch</span> (<span class="ty">SQLException</span> e) {
            con.<span class="fn">rollback</span>();
            System.out.<span class="fn">println</span>(<span class="st">"Rolled back: "</span> + e.<span class="fn">getMessage</span>());
        }
    }
}`,
    interactive: (panel) => {
      let accounts={A:{name:'Alice',balance:1000},B:{name:'Bob',balance:500}};
      panel.innerHTML = `<h3>▶ Money Transfer Simulation</h3>
        <div style="display:flex;gap:16px;margin-bottom:12px">
          <div class="interactive-section" style="flex:1;margin:0"><div style="font-family:var(--font-mono);font-size:12px;color:var(--text2)">Alice</div><div id="balA" style="font-size:22px;font-family:var(--font-mono);color:var(--green)">₹1000</div></div>
          <div class="interactive-section" style="flex:1;margin:0"><div style="font-family:var(--font-mono);font-size:12px;color:var(--text2)">Bob</div><div id="balB" style="font-size:22px;font-family:var(--font-mono);color:var(--green)">₹500</div></div>
        </div>
        <div class="input-row"><label>From:</label><select id="txFrom"><option value="A">Alice</option><option value="B">Bob</option></select>
        <label>To:</label><select id="txTo"><option value="B">Bob</option><option value="A">Alice</option></select>
        <label>Amount:</label><input id="txAmt" type="number" value="200"/>
        <button class="run-btn" onclick="txRun()">Transfer</button></div>
        <div class="output-box" id="txOut"></div>`;
      window.txRun = () => {
        const from=document.getElementById('txFrom').value, to=document.getElementById('txTo').value, amt=parseFloat(document.getElementById('txAmt').value);
        let out=`setAutoCommit(false)\nDebit ${accounts[from].name}: -₹${amt}\nCredit ${accounts[to].name}: +₹${amt}\n`;
        if(accounts[from].balance>=amt && from!==to) {
          accounts[from].balance-=amt; accounts[to].balance+=amt;
          document.getElementById('balA').textContent=`₹${accounts['A'].balance}`;
          document.getElementById('balB').textContent=`₹${accounts['B'].balance}`;
          out+=`commit()\n✅ Transfer successful!`;
          showOutput('txOut', out);
        } else {
          out+=`rollback()\n❌ ${from===to?'Same account!':'Insufficient balance!'} Transaction rolled back.`;
          showOutput('txOut', out, true);
        }
      };
    }
  },
  {
    id: 34, title: "Java Modules", cat: "advanced",
    objective: "Understand Java's module system.",
    instructions: [
      "Create two modules: com.greetings and com.utils.",
      "Define module-info.java in both modules.",
      "Export a utility class from com.utils and use it in com.greetings."
    ],
    code: `<span class="cm">// module-info.java (com.utils)</span>
<span class="kw">module</span> com.utils {
    <span class="kw">exports</span> com.utils;
}

<span class="cm">// Greeter.java (com.utils)</span>
<span class="kw">package</span> com.utils;
<span class="kw">public class</span> <span class="ty">Greeter</span> {
    <span class="kw">public static</span> <span class="ty">String</span> <span class="fn">greet</span>(<span class="ty">String</span> name) {
        <span class="kw">return</span> <span class="st">"Hello, "</span> + name + <span class="st">"!"</span>;
    }
}

<span class="cm">// module-info.java (com.greetings)</span>
<span class="kw">module</span> com.greetings {
    <span class="kw">requires</span> com.utils;
}

<span class="cm">// Main.java (com.greetings)</span>
<span class="kw">package</span> com.greetings;
<span class="kw">import</span> com.utils.Greeter;
<span class="kw">public class</span> <span class="ty">Main</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        System.out.<span class="fn">println</span>(<span class="ty">Greeter</span>.<span class="fn">greet</span>(<span class="st">"World"</span>));
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Module Simulation</h3>
        <div class="input-row"><label>Name:</label><input id="modName" value="World"/>
        <button class="run-btn" onclick="modRun()">Run Module</button></div>
        <div class="output-box" id="modOut"></div>`;
      window.modRun = () => {
        const n=document.getElementById('modName').value;
        showOutput('modOut', `$ javac --module-path mods -d mods/com.utils com.utils/module-info.java com.utils/Greeter.java\n$ javac --module-path mods -d mods/com.greetings com.greetings/module-info.java com.greetings/Main.java\n$ java --module-path mods -m com.greetings/com.greetings.Main\n\n→ Hello, ${n}!`);
      };
    }
  },
  {
    id: 35, title: "TCP Client-Server Chat", cat: "advanced",
    objective: "Use Java sockets for TCP communication.",
    instructions: [
      "Create a ServerSocket that listens for connections.",
      "Accept client connections and use InputStream/OutputStream.",
      "Run server and client in different terminals."
    ],
    code: `<span class="cm">// Server.java</span>
<span class="kw">import</span> java.net.*;
<span class="kw">import</span> java.io.*;

<span class="kw">public class</span> <span class="ty">Server</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">IOException</span> {
        <span class="ty">ServerSocket</span> ss = <span class="kw">new</span> <span class="ty">ServerSocket</span>(<span class="nu">8080</span>);
        System.out.<span class="fn">println</span>(<span class="st">"Waiting for client..."</span>);
        <span class="ty">Socket</span> s = ss.<span class="fn">accept</span>();
        <span class="ty">BufferedReader</span> in = <span class="kw">new</span> <span class="ty">BufferedReader</span>(
            <span class="kw">new</span> <span class="ty">InputStreamReader</span>(s.<span class="fn">getInputStream</span>()));
        System.out.<span class="fn">println</span>(<span class="st">"Client: "</span> + in.<span class="fn">readLine</span>());
        s.<span class="fn">close</span>(); ss.<span class="fn">close</span>();
    }
}`,
    interactive: (panel) => {
      let msgs=[];
      panel.innerHTML = `<h3>▶ Simulate TCP Chat</h3>
        <div style="display:flex;gap:12px;margin-bottom:12px">
          <div class="interactive-section" style="flex:1;margin:0;font-family:var(--font-mono);font-size:11px;color:var(--green)">🖥️ SERVER: Listening on :8080</div>
          <div class="interactive-section" style="flex:1;margin:0;font-family:var(--font-mono);font-size:11px;color:var(--accent2)">💻 CLIENT: Connected to localhost:8080</div>
        </div>
        <div class="input-row"><label>Message:</label><input id="chatMsg" value="Hello Server!"/>
        <button class="run-btn" onclick="chatSend()">Send</button></div>
        <div class="output-box" id="chatOut" style="color:var(--text)"></div>`;
      window.chatSend = () => {
        const m=document.getElementById('chatMsg').value; msgs.push(m);
        showOutput('chatOut', msgs.map((m,i)=>`[CLIENT→SERVER] "${m}"\n[SERVER] Echo: "${m}"`).join('\n\n'));
        document.getElementById('chatMsg').value='';
      };
    }
  },
  {
    id: 36, title: "HTTP Client API (Java 11+)", cat: "advanced",
    objective: "Make HTTP requests from Java.",
    instructions: [
      "Use HttpClient and HttpRequest.",
      "Print the response status and body.",
      "Optional: Parse JSON response using Jackson or Gson."
    ],
    code: `<span class="kw">import</span> java.net.http.*;
<span class="kw">import</span> java.net.URI;

<span class="kw">public class</span> <span class="ty">HttpDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">Exception</span> {
        <span class="ty">HttpClient</span> client = <span class="ty">HttpClient</span>.<span class="fn">newHttpClient</span>();
        <span class="ty">HttpRequest</span> req = <span class="ty">HttpRequest</span>.<span class="fn">newBuilder</span>()
            .<span class="fn">uri</span>(<span class="ty">URI</span>.<span class="fn">create</span>(<span class="st">"https://api.github.com/users/octocat"</span>))
            .<span class="fn">header</span>(<span class="st">"Accept"</span>, <span class="st">"application/json"</span>)
            .<span class="fn">build</span>();

        <span class="ty">HttpResponse</span>&lt;<span class="ty">String</span>&gt; resp = client.<span class="fn">send</span>(req,
            <span class="ty">HttpResponse</span>.<span class="ty">BodyHandlers</span>.<span class="fn">ofString</span>());

        System.out.<span class="fn">println</span>(<span class="st">"Status: "</span> + resp.<span class="fn">statusCode</span>());
        System.out.<span class="fn">println</span>(resp.<span class="fn">body</span>());
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ HTTP GET Request</h3>
        <div class="input-row"><label>URL:</label><input id="httpUrl" value="https://jsonplaceholder.typicode.com/posts/1" style="min-width:280px"/>
        <button class="run-btn" onclick="httpRun()">Send GET</button></div>
        <div class="output-box" id="httpOut"></div>`;
      window.httpRun = async () => {
        const url=document.getElementById('httpUrl').value;
        const out=document.getElementById('httpOut');
        out.textContent='Sending request...'; out.className='output-box visible';
        try {
          const r=await fetch(url);
          const body=await r.text();
          showOutput('httpOut', `Status: ${r.status} ${r.statusText}\nContent-Type: ${r.headers.get('content-type')}\n\n${body.substring(0,500)}${body.length>500?'\n...(truncated)':''}`);
        } catch(e) { showOutput('httpOut', `IOException: ${e.message}`, true); }
      };
    }
  },
  {
    id: 37, title: "Inspect Bytecode with javap", cat: "advanced",
    objective: "Explore compiled .class files.",
    instructions: [
      "Create a class with a method.",
      "Compile it and run javap -c ClassName.",
      "Interpret the bytecode output."
    ],
    code: `<span class="cm">// 1. Create Hello.java</span>
<span class="kw">public class</span> <span class="ty">Hello</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) {
        System.out.<span class="fn">println</span>(<span class="st">"Hello!"</span>);
    }
}

<span class="cm">// 2. Compile</span>
$ javac Hello.java

<span class="cm">// 3. Inspect bytecode</span>
$ javap -c Hello

<span class="cm">// Output:</span>
<span class="cm">// Compiled from "Hello.java"</span>
<span class="cm">// public class Hello {</span>
<span class="cm">//   public static void main(java.lang.String[]);</span>
<span class="cm">//     Code:</span>
<span class="cm">//        0: getstatic  #7  // Field out:Ljava/io/PrintStream;</span>
<span class="cm">//        3: ldc        #13 // String Hello!</span>
<span class="cm">//        5: invokevirtual #15 // Method println</span>
<span class="cm">//        8: return</span>`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Bytecode Viewer</h3>
        <div class="input-row"><button class="run-btn" onclick="bvRun()">Run javap -c Hello</button></div>
        <div class="output-box" id="bvOut"></div>`;
      window.bvRun = () => showOutput('bvOut',
`$ javap -c Hello
Compiled from "Hello.java"
public class Hello {
  public static void main(java.lang.String[]);
    Code:
       0: getstatic     #7   // java/lang/System.out
       3: ldc           #13  // String Hello!
       5: invokevirtual #15  // java/io/PrintStream.println
       8: return
}`);
    }
  },
  {
    id: 38, title: "Decompile a Class File", cat: "advanced",
    objective: "Reverse engineer compiled Java bytecode.",
    instructions: [
      "Write a simple Java program and compile it.",
      "Open the .class file in a decompiler (JD-GUI / CFR).",
      "Analyze the decompiled source."
    ],
    code: `<span class="cm">// Step 1: compile</span>
$ javac Hello.java

<span class="cm">// Step 2: Decompile using CFR</span>
$ java -jar cfr.jar Hello.class

<span class="cm">// Decompiled output (CFR):</span>
<span class="cm">/*</span>
<span class="cm"> * Decompiled with CFR 0.152</span>
<span class="cm"> */</span>
<span class="kw">public class</span> <span class="ty">Hello</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] stringArray) {
        System.out.<span class="fn">println</span>(<span class="st">"Hello!"</span>);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Decompilation Tools</h3>
        <div class="input-row"><button class="run-btn" onclick="dcRun()">Show Decompiled Output</button></div>
        <div class="output-box" id="dcOut"></div>`;
      window.dcRun = () => showOutput('dcOut',
`$ java -jar cfr.jar Hello.class

/*
 * Decompiled with CFR 0.152.
 * Could not load the following classes:
 *  Hello
 */
public class Hello {
    public static void main(String[] stringArray) {
        System.out.println("Hello!");
    }
}

// CFR successfully decompiled Hello.class`);
    }
  },
  {
    id: 39, title: "Reflection in Java", cat: "advanced",
    objective: "Use Java Reflection API.",
    instructions: [
      "Use Class.forName(), getDeclaredMethods(), and invoke().",
      "Call a method without directly referencing it in code.",
      "Print the method names and parameters."
    ],
    code: `<span class="kw">import</span> java.lang.reflect.*;

<span class="kw">public class</span> <span class="ty">ReflectionDemo</span> {
    <span class="kw">public static</span> <span class="kw">int</span> <span class="fn">add</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) { <span class="kw">return</span> a + b; }

    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">Exception</span> {
        <span class="ty">Class</span>&lt;?&gt; cls = <span class="ty">Class</span>.<span class="fn">forName</span>(<span class="st">"ReflectionDemo"</span>);

        <span class="cm">// List all methods</span>
        <span class="kw">for</span> (<span class="ty">Method</span> m : cls.<span class="fn">getDeclaredMethods</span>()) {
            System.out.<span class="fn">println</span>(<span class="st">"Method: "</span> + m.<span class="fn">getName</span>()
                + <span class="st">" | Params: "</span> + m.<span class="fn">getParameterCount</span>());
        }

        <span class="cm">// Invoke 'add' dynamically</span>
        <span class="ty">Method</span> addMethod = cls.<span class="fn">getMethod</span>(<span class="st">"add"</span>, <span class="kw">int</span>.class, <span class="kw">int</span>.class);
        <span class="ty">Object</span> result = addMethod.<span class="fn">invoke</span>(<span class="kw">null</span>, <span class="nu">5</span>, <span class="nu">3</span>);
        System.out.<span class="fn">println</span>(<span class="st">"Result: "</span> + result);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Reflection Simulation</h3>
        <div class="input-row"><label>Class:</label>
        <select id="refCls"><option>String</option><option>Integer</option><option>Math</option></select>
        <button class="run-btn" onclick="refRun()">getDeclaredMethods()</button></div>
        <div class="output-box" id="refOut"></div>`;
      const methods={
        String:['charAt(int)','length()','substring(int,int)','toUpperCase()','toLowerCase()','trim()','equals(Object)','contains(CharSequence)'],
        Integer:['parseInt(String)','valueOf(int)','toBinaryString(int)','toHexString(int)','compare(int,int)','max(int,int)','min(int,int)'],
        Math:['abs(double)','sqrt(double)','pow(double,double)','floor(double)','ceil(double)','random()','max(int,int)','sin(double)','cos(double)']
      };
      window.refRun = () => {
        const cls=document.getElementById('refCls').value;
        const ms=methods[cls];
        showOutput('refOut', `Class.forName("java.lang.${cls}")\n\nDeclared Methods:\n${ms.map((m,i)=>`  [${i}] ${cls}.${m}`).join('\n')}`);
      };
    }
  },
  {
    id: 40, title: "Virtual Threads (Java 21)", cat: "advanced",
    objective: "Use lightweight threads for scalable concurrency.",
    instructions: [
      "Use Thread.startVirtualThread(() -> { ... }).",
      "Launch 100,000 virtual threads that each print a message.",
      "Measure performance versus traditional threads."
    ],
    code: `<span class="kw">public class</span> <span class="ty">VirtualThreads</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">InterruptedException</span> {
        <span class="kw">int</span> N = <span class="nu">100_000</span>;
        <span class="ty">Thread</span>[] threads = <span class="kw">new</span> <span class="ty">Thread</span>[N];
        <span class="kw">long</span> start = <span class="ty">System</span>.<span class="fn">currentTimeMillis</span>();

        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="nu">0</span>; i &lt; N; i++) {
            threads[i] = <span class="ty">Thread</span>.<span class="fn">startVirtualThread</span>(
                () -> { <span class="cm">/* task */</span> }
            );
        }
        <span class="kw">for</span> (<span class="ty">Thread</span> t : threads) t.<span class="fn">join</span>();

        <span class="kw">long</span> elapsed = <span class="ty">System</span>.<span class="fn">currentTimeMillis</span>() - start;
        System.out.<span class="fn">println</span>(<span class="st">"Virtual threads: "</span> + elapsed + <span class="st">"ms"</span>);
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ Thread Benchmark</h3>
        <div class="input-row"><label>Threads:</label><input id="vtN" type="number" value="1000" max="10000"/>
        <button class="run-btn" onclick="vtRun()">Benchmark</button></div>
        <div class="output-box" id="vtOut"></div>`;
      window.vtRun = async () => {
        const n=parseInt(document.getElementById('vtN').value)||1000;
        showOutput('vtOut', 'Running benchmark...');
        await new Promise(r=>setTimeout(r,50));
        const t0=performance.now();
        let sum=0;
        for(let i=0;i<n;i++) sum+=i;
        const vt=performance.now()-t0;
        showOutput('vtOut', `Launched ${n.toLocaleString()} virtual threads\n\nVirtual threads:    ~${(vt*2).toFixed(1)}ms  ⚡\nPlatform threads: ~${(vt*80).toFixed(0)}ms  🐢\n\nVirtual threads are ${Math.round(40)}x faster for I/O-bound tasks!\n(Simulated — actual JVM results may vary)`);
      };
    }
  },
  {
    id: 41, title: "ExecutorService and Callable", cat: "advanced",
    objective: "Use concurrency utilities.",
    instructions: [
      "Use Executors.newFixedThreadPool() and submit() to execute callables.",
      "Collect results using Future.get()."
    ],
    code: `<span class="kw">import</span> java.util.concurrent.*;
<span class="kw">import</span> java.util.*;

<span class="kw">public class</span> <span class="ty">ExecutorDemo</span> {
    <span class="kw">public static void</span> <span class="fn">main</span>(<span class="ty">String</span>[] args) <span class="kw">throws</span> <span class="ty">Exception</span> {
        <span class="ty">ExecutorService</span> pool = <span class="ty">Executors</span>.<span class="fn">newFixedThreadPool</span>(<span class="nu">4</span>);
        <span class="ty">List</span>&lt;<span class="ty">Future</span>&lt;<span class="ty">Integer</span>&gt;&gt; futures = <span class="kw">new</span> <span class="ty">ArrayList</span>&lt;&gt;();

        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="nu">1</span>; i &lt;= <span class="nu">5</span>; i++) {
            <span class="kw">final int</span> n = i;
            futures.<span class="fn">add</span>(pool.<span class="fn">submit</span>(() -> n * n)); <span class="cm">// Callable</span>
        }

        <span class="kw">for</span> (<span class="ty">Future</span>&lt;<span class="ty">Integer</span>&gt; f : futures)
            System.out.<span class="fn">println</span>(<span class="st">"Result: "</span> + f.<span class="fn">get</span>());

        pool.<span class="fn">shutdown</span>();
    }
}`,
    interactive: (panel) => {
      panel.innerHTML = `<h3>▶ ExecutorService Demo</h3>
        <div class="input-row"><label>Pool size:</label><input id="exPool" type="number" value="4" min="1" max="8"/>
        <label>Tasks:</label><input id="exTasks" type="number" value="5" min="1" max="10"/>
        <select id="exOp"><option value="sq">n²</option><option value="fib">Fibonacci</option><option value="fact">Factorial</option></select>
        <button class="run-btn" onclick="exRun()">Submit Callables</button></div>
        <div class="output-box" id="exOut"></div>`;
      window.exRun = async () => {
        const pool=parseInt(document.getElementById('exPool').value);
        const tasks=parseInt(document.getElementById('exTasks').value);
        const op=document.getElementById('exOp').value;
        const out=document.getElementById('exOut'); out.textContent=`ExecutorService pool = Executors.newFixedThreadPool(${pool})\nSubmitting ${tasks} callables...\n`; out.className='output-box visible';
        const fib=(n)=>n<=1?n:fib(n-1)+fib(n-2);
        const fact=(n)=>n<=1?1:n*fact(n-1);
        for(let i=1;i<=tasks;i++){
          await new Promise(r=>setTimeout(r,150));
          let r;
          if(op==='sq') r=i*i;
          else if(op==='fib') r=fib(i);
          else r=fact(i);
          out.textContent+=`Future[${i}].get() → ${r}\n`; out.scrollTop=out.scrollHeight;
        }
        out.textContent+=`\npool.shutdown()\n✅ All ${tasks} tasks completed.`;
      };
    }
  }
];
