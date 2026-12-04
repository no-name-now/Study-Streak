/* SEN 412 deck 6 (uploaded 4 Dec 2026): "Variables – Scope, Lifetime, Referencing Environment"
   Source: "Survey of Programming/CSC413 - 6 Variables - Bindings - SCope liftetime.pptx" (24 slides).
   Built only from the slides; anything beyond them is labelled additional context.
   Inserted as t9, before the defense-prep topic (t8, noExam). */
(function(){
const D=window.COURSE_DATA.sen412;

const t7=D.topics.find(t=>t.id==='t7');
if(t7)t7.why='Storage bindings, scope, closures and semantics. Scope and lifetime are now on the slides (deck 6, next topic); semantics and closures are still additional context from the past paper.';

const T={id:'t9',title:'Deck 6: Scope, lifetime and referencing environment',
why:'Newest deck (4 Dec). Static vs dynamic scope with code, scope vs lifetime and the four lifetime categories: the core of the scenario question.',
cards:[
{h:'Scope',b:`<p class="def"><b>Scope</b> of a variable = the range of statements over which it is visible: the region of program text where a binding between a name and an entity is valid.</p>
<ul><li><b>Local</b> variables of a unit: declared in that unit.</li><li><b>Nonlocal (global)</b> variables of a unit: visible in the unit but <i>not</i> declared there.</li></ul>`},
{h:'Scope rules',b:`<p class="def">The <b>scope rules</b> of a language decide how references to names are associated with variables.</p>
<ul><li><b>Global scope:</b> accessible anywhere.</li><li><b>Local scope:</b> limited to a block or function.</li><li><b>Nested scope:</b> inner functions can access outer variables (lexical closure).</li></ul>`},
{h:'Static scope',b:`<p class="def"><b>Static scope</b> is based on the program text: a declaration is first sought locally, then in the next larger enclosing scope, until one is found for the name.</p>
<ul><li>Lexical in nature.</li><li>Decided at <b>compile time</b> from program structure.</li><li>Used by C, Java, Python and most modern languages.</li></ul>
<p class="hook">Static = where the code is <b>written</b>.</p>`},
{h:'Static scope: the slide example',b:`<pre>x = 10
def f():
    print(x)
def g():
    x = 5
    f()
g()</pre><p><code>f()</code> prints <b>10</b>. f has no local x, so Python searches the text that <i>encloses</i> f, which is the global x = 10. The x = 5 inside g is invisible to f.</p>
<p>The Java version (private static int x = 10; g declares int x = 5 and calls f) also prints <b>10</b>: f uses the class-level x, not g's local one.</p>`},
{h:'Evaluation of static scope',b:`<p><b>Works well</b> in many situations.</p><p><b>Problems:</b></p><ul><li>In most cases, <b>too much access</b> is possible.</li><li>As a program evolves, the initial structure is destroyed: local variables often become global, and subprograms gravitate towards being global rather than nested.</li></ul>`},
{h:'Dynamic scope',b:`<p class="def"><b>Dynamic scope</b> is decided at <b>run time</b>, from the <b>calling sequence</b> of program units, not their textual layout.</p>
<p>A reference is connected to a declaration by searching <b>back through the chain of subprogram calls</b> that led execution to this point.</p>
<p class="hook">Dynamic = who <b>called</b> you.</p>
<p>In the f/g example, dynamic scope would make f print <b>5</b> (it finds g's x first on the call chain). Python does not do this because it is lexical.</p>`},
{h:'Dynamic flavour in JavaScript: <code>this</code>',b:`<pre>const scope = {
  x: 10,
  f: function(){ console.log(this.x); },  // 'this' is dynamic
  g: function(){ this.x = 5; this.f(); }
};
scope.g();   // 5</pre><p>JavaScript variables are lexically scoped, but <code>this</code> is bound <b>dynamically</b>: by how the function is called. g sets this.x = 5, then f reads it, so the output is 5.</p>
<p class="trap">JavaScript is still a statically scoped language. Only <code>this</code> behaves dynamically.</p>`},
{h:'big / sub1 / sub2',b:`<pre>function big() {
  function sub1() { var x = 7; ... }
  function sub2() { var y = x; }
  var x = 3;
}</pre><ul><li><b>Static scoping:</b> x in sub2 refers to <b>big's x</b>, so y = <b>3</b>.</li><li><b>Dynamic scoping:</b> x in sub2 refers to <b>sub1's x</b>, so y = <b>7</b>.</li></ul>
<p class="kbd">Additional context (Sebesta): the dynamic answer assumes the call chain big → sub1 → sub2. If big called sub2 directly, dynamic scope would also find big's x = 3.</p>`},
{h:'Evaluation of dynamic scope',b:`<p><b>Advantage:</b> convenience.</p><p><b>Disadvantages:</b></p><ul><li>While a subprogram runs, its variables are visible to <b>all subprograms it calls</b>.</li><li><b>Impossible to statically type check.</b></li><li><b>Poor readability:</b> you cannot tell from the text which variable (or type) a name refers to.</li></ul>`},
{h:'Exercise: dynamic scope in Python and JS',b:`<p>The slide asks: how could you implement dynamic scoping in Python and JavaScript, which mainly support lexical scoping? <b>Additional context</b> (not on the slide):</p>
<ul><li><b>Pass the environment explicitly</b> as a parameter (a dict or object) down the call chain.</li><li><b>A global stack of bindings:</b> push a value on entry, pop it on exit (Python <code>with</code> context manager, <code>try/finally</code>).</li><li>Python <b><code>contextvars</code></b>, or reading the caller's frame with <code>inspect</code> (hacky).</li><li>JavaScript <b><code>this</code></b> with <code>call</code>/<code>apply</code>/<code>bind</code>, as on the slide.</li></ul>`},
{h:'Scope vs lifetime',b:`<p>Closely related but <b>different</b> concepts.</p><ul><li><b>Scope</b> = range of statements where the variable is <b>visible</b> (space, program text).</li><li><b>Lifetime</b> = duration for which the variable is <b>allocated memory</b> (time, execution).</li></ul>
<p class="trap">A C <code>static</code> local variable has local scope but lives for the whole run. Additional context, but a classic exam example.</p>`},
{h:'The four lifetime categories',b:`<table><tr><th>Category</th><th>Allocation</th><th>Example</th></tr>
<tr><td><b>Static</b></td><td>Before execution</td><td>Global variables in C</td></tr>
<tr><td><b>Stack-dynamic</b></td><td>When the function is called</td><td>Local variables</td></tr>
<tr><td><b>Explicit heap-dynamic</b></td><td>Manual allocation</td><td><code>new</code> in Java, <code>malloc</code> in C</td></tr>
<tr><td><b>Implicit heap-dynamic</b></td><td>Managed by the interpreter</td><td>Python/JavaScript objects</td></tr></table>`},
{h:'Lifetime in Python (slide example)',b:`<pre>x = 5          # static
def func():
    x = 10     # stack dynamic
    y = [1,2]  # implicit heap dynamic</pre><p>The module-level x lives for the whole program, so the slide calls it static. x inside func exists only while func runs. The list is created on the heap and managed automatically by the interpreter.</p>`},
{h:'Referencing environment',b:`<p class="def">The <b>referencing environment</b> of a statement = the set of all active bindings (all names) visible at that point of execution.</p>
<ul><li><b>Static scoping:</b> local variables + all visible variables in all <b>enclosing scopes</b>. Decided by the <b>program text</b>.</li><li><b>Dynamic scoping:</b> local variables + all visible variables in all <b>active subprograms</b>. Decided by the <b>call stack</b>.</li></ul>`},
{h:'Summary: names and identifiers',b:`<table><tr><th>Concept</th><th>C / Java</th><th>JavaScript</th><th>Python</th></tr>
<tr><td>Declaration</td><td><code>int totalMarks = 90;</code></td><td><code>let totalMarks = 90;</code></td><td><code>total_marks = 90</code></td></tr>
<tr><td>Case sensitive?</td><td>Yes: Sum ≠ sum</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Invalid</td><td><code>int 3name;</code></td><td><code>let 3name;</code></td><td><code>3name = 10</code></td></tr></table><p>All four are case sensitive, and none allows an identifier to start with a digit.</p>`},
{h:'Summary: binding time by language',b:`<table><tr><th>Binding</th><th>C</th><th>Java</th><th>JavaScript</th><th>Python</th></tr>
<tr><td>Compile time</td><td><code>int a = 10;</code></td><td><code>int a = 10;</code></td><td>n/a</td><td>n/a</td></tr>
<tr><td>Run time (dynamic)</td><td>n/a</td><td>n/a</td><td><code>let a = 10; a = "ten";</code></td><td><code>a = 10; a = "ten"</code></td></tr>
<tr><td>Load time</td><td>Global variable initialisation</td><td>Static class initialisation</td><td>Script variables loaded to memory</td><td>Module-level variables</td></tr>
<tr><td>Link time</td><td>External references resolved</td><td>JVM bytecode linking</td><td>Not applicable</td><td>Module import resolution</td></tr></table>`},
{h:'Summary: scope by language',b:`<table><tr><th>Scope</th><th>What happens</th></tr>
<tr><td><b>Block</b></td><td>C, Java, JS <code>let</code>: <code>{ int x=5; }</code> then using x outside is an <b>error</b>. Python has no block scope; x made inside a function is local to that function.</td></tr>
<tr><td><b>Global</b></td><td>A g declared at the top (C global, Java <code>static</code> field, JS <code>var</code>, Python module) is readable inside f.</td></tr>
<tr><td><b>Nested (lexical)</b></td><td>An inner declaration <b>shadows</b> the outer one (C: inner g = 2 prints 2). JS and Python inner functions read the outer function's g.</td></tr></table>
<p>The f/g test in <b>all four</b> languages prints <b>10</b>: C, Java, JavaScript and Python are all statically (lexically) scoped.</p>`}
],
recall:[
['Define scope.','The range of statements over which a variable is visible: the region of program text where a name–entity binding is valid.'],
['Local vs nonlocal variables?','Local: declared in the unit. Nonlocal (global): visible in the unit but declared outside it.'],
['Three kinds of scope the slides list.','Global (anywhere), local (block or function), nested (inner functions see outer variables: lexical closure).'],
['When is static scope determined?','At compile time, from the program text (lexical).'],
['When is dynamic scope determined?','At run time, from the calling sequence of subprograms.'],
['x=10; f prints x; g sets x=5 and calls f. Output under static and dynamic scope?','Static: 10. Dynamic: 5.'],
['big/sub1/sub2: what is y under static and dynamic scoping?','Static: y = 3 (big\'s x). Dynamic: y = 7 (sub1\'s x).'],
['Two problems with static scope.','Too much access is possible; as programs evolve, locals become global and subprograms gravitate to global.'],
['One advantage and three disadvantages of dynamic scope.','Advantage: convenience. Disadvantages: a subprogram\'s variables are visible to everything it calls; impossible to statically type check; poor readability.'],
['Scope vs lifetime?','Scope: where a variable is visible (text). Lifetime: how long it is allocated memory (execution time).'],
['Four lifetime categories, with an example each.','Static: C globals. Stack-dynamic: local variables. Explicit heap-dynamic: new/malloc. Implicit heap-dynamic: Python/JS objects.'],
['Define referencing environment.','The set of all active bindings visible at a point of execution.'],
['Referencing environment under static vs dynamic scope?','Static: locals + enclosing scopes (program text). Dynamic: locals + all active subprograms (call stack).'],
['Which part of JavaScript is bound dynamically?','this: it depends on how the function is called.'],
['Python binding time for module-level variables?','Load time (and import resolution happens at link time).']
],
quiz:[
{k:'mcq',q:'Static scope is determined…',o:['At compile time from program text','At run time from the call chain','At load time','By the garbage collector'],a:0},
{k:'mcq',q:'x=10; def f(): print(x); def g(): x=5; f(); g(). Python prints…',o:['10','5','None','NameError'],a:0},
{k:'mcq',q:'Under dynamic scoping the same code would print…',o:['10','5','None','Error'],a:1},
{k:'mcq',q:'big/sub1/sub2: under static scoping, y in sub2 is…',o:['3','7','undefined','Error'],a:0},
{k:'mcq',q:'big/sub1/sub2 (called big → sub1 → sub2): under dynamic scoping, y is…',o:['3','7','undefined','Error'],a:1},
{k:'mcq',q:'A local variable inside a function is…',o:['Static','Stack-dynamic','Explicit heap-dynamic','Implicit heap-dynamic'],a:1},
{k:'mcq',q:'new in Java and malloc in C create…',o:['Static','Stack-dynamic','Explicit heap-dynamic','Implicit heap-dynamic'],a:2},
{k:'mcq',q:'y = [1,2] inside a Python function is…',o:['Static','Stack-dynamic','Explicit heap-dynamic','Implicit heap-dynamic'],a:3},
{k:'mcq',q:'Global variables in C are allocated…',o:['Before execution','When a function is called','By new','By the interpreter'],a:0},
{k:'tf',q:'Scope and lifetime are the same concept.',a:false,w:'Scope is visibility in the text; lifetime is how long memory is allocated.'},
{k:'tf',q:'Dynamic scope makes static type checking impossible.',a:true},
{k:'tf',q:'In the JS object example, scope.g() prints 5 because this is bound dynamically.',a:true},
{k:'tf',q:'Python supports block scope like C: a variable made inside an if block disappears after it.',a:false,w:'Python has function (not block) scope.'},
{k:'tf',q:'int 3name; is a valid identifier in C.',a:false,w:'Identifiers cannot start with a digit in C, Java, JS or Python.'},
{k:'gap',q:'The set of all active bindings visible at a point of execution is the ___ environment.',a:'referencing'},
{k:'gap',q:'The duration for which a variable is allocated memory is its ___.',a:'lifetime'},
{k:'gap',q:'Dynamic scope searches back through the chain of subprogram ___.',a:'calls',alt:['call']},
{k:'gap',q:'Static scope is also called ___ scope.',a:'lexical'},
{k:'mcq',q:'In a dynamically scoped language the referencing environment is decided by…',o:['The program text','The call stack','The compiler only','The linker'],a:1},
{k:'mcq',q:'Which is the main ADVANTAGE of dynamic scope on the slides?',o:['Readability','Convenience','Static type checking','Speed'],a:1}
],
theory:[
{q:'Using the code below, explain static and dynamic scoping, state the output of each, and evaluate both.<pre>x = 10\ndef f():\n    print(x)\ndef g():\n    x = 5\n    f()\ng()</pre>',
 pts:['Static scope: from program text, searched locally then enclosing scopes, compile time','Dynamic scope: from the calling sequence at run time','Static output: 10 (global x)','Dynamic output: 5 (g\'s x on the call chain)','Python is lexical, so it prints 10','Static: works well; problems are too much access and structure decay','Dynamic: convenient; but visible to all callees, no static type checking, poor readability','Conclusion'],
 model:`<p><b>Background.</b> Scope is the range of statements over which a variable is visible. Scope rules decide which declaration a name refers to (deck 6).</p>
<p><b>Answer and solution.</b></p><ul><li><b>Static (lexical) scope</b> resolves a name from the program text: look locally, then in each larger enclosing scope, at compile time. f has no local x, and the text around f holds the global x, so f prints <b>10</b>. C, Java and Python work this way, so Python prints 10.</li>
<li><b>Dynamic scope</b> resolves a name at run time by searching back through the chain of calls. f was called by g, and g has x = 5, so f would print <b>5</b>.</li></ul>
<p><b>Scenario.</b> A grading program sets <code>pass_mark = 50</code> globally. A helper <code>is_pass(score)</code> reads pass_mark. A make-up exam function sets its own <code>pass_mark = 40</code> and calls is_pass. Static scope still uses 50, so the result is predictable from the text. Dynamic scope would use 40, so the same helper behaves differently depending on who called it.</p>
<p><b>How they combine.</b> Static scope: works well, but too much access is possible and, as programs evolve, locals drift to global. Dynamic scope: convenient, but a subprogram's variables are visible to every subprogram it calls, static type checking is impossible and readability is poor.</p>
<p><b>Conclusion.</b> Static scope wins for reliability and readability, which is why C, Java, JavaScript and Python all use it.</p>`},
{q:'Distinguish scope from lifetime. Describe the four lifetime categories with examples, and classify each variable in: <pre>x = 5\ndef func():\n    x = 10\n    y = [1,2]</pre>',
 pts:['Scope = visibility in program text','Lifetime = duration memory is allocated','Static: before execution, C globals','Stack-dynamic: when function called, locals','Explicit heap-dynamic: manual, new/malloc','Implicit heap-dynamic: interpreter-managed, Python/JS objects','Module x = static (whole run)','func x = stack-dynamic; y list = implicit heap-dynamic'],
 model:`<p><b>Background.</b> Scope and lifetime are closely related but different (deck 6).</p>
<p><b>Answer and solution.</b> <b>Scope</b> is the range of statements where a variable is visible; <b>lifetime</b> is how long it is allocated memory.</p>
<table><tr><th>Category</th><th>Allocated</th><th>Example</th></tr><tr><td>Static</td><td>Before execution</td><td>C global variables</td></tr><tr><td>Stack-dynamic</td><td>When the function is called</td><td>Local variables</td></tr><tr><td>Explicit heap-dynamic</td><td>Manually by the programmer</td><td>Java <code>new</code>, C <code>malloc</code></td></tr><tr><td>Implicit heap-dynamic</td><td>Automatically by the interpreter</td><td>Python/JavaScript objects</td></tr></table>
<p><b>Scenario.</b> In the code: module-level <code>x = 5</code> is <b>static</b> (exists for the whole run); <code>x = 10</code> in func is <b>stack-dynamic</b> (created when func is called, gone when it returns); <code>y = [1,2]</code> is <b>implicit heap-dynamic</b> (a heap object the interpreter manages).</p>
<p><b>How they combine.</b> The two x's share a name but have different scopes (module vs function) and different lifetimes (whole run vs one call). Additional context: a C <code>static</code> local variable has local scope but static lifetime, which shows the two ideas are independent.</p>
<p><b>Conclusion.</b> Scope answers "where can I use it?"; lifetime answers "how long does it exist?".</p>`},
{q:'Define the referencing environment. Explain how it differs under static and dynamic scoping, using big/sub1/sub2 to find x and y.<pre>function big() {\n  function sub1() { var x = 7; }\n  function sub2() { var y = x; }\n  var x = 3;\n}</pre>',
 pts:['Definition: all active bindings visible at a point of execution','Static: locals + enclosing scopes, decided by text','Dynamic: locals + active subprograms, decided by call stack','Static: x in sub2 = big\'s x, y = 3','Dynamic (big→sub1→sub2): x = sub1\'s x, y = 7','Readability/type-checking consequence'],
 model:`<p><b>Background.</b> The referencing environment of a statement is the set of all active bindings (names) visible at that point of execution (deck 6).</p>
<p><b>Answer and solution.</b> Under <b>static scoping</b> it is the local variables plus every visible variable in all <b>enclosing scopes</b>, so it is fixed by the program text. Under <b>dynamic scoping</b> it is the local variables plus every visible variable in all <b>active subprograms</b>, so it depends on the call stack.</p>
<p><b>Scenario.</b> In sub2, x is not local. Static: the enclosing scope is big, so x = big's x and <b>y = 3</b>. Dynamic, with the call chain big → sub1 → sub2 (Sebesta's version, additional context): the most recent active x is sub1's, so <b>y = 7</b>.</p>
<p><b>How they combine.</b> With static scope a reader can find x's declaration by reading the code. With dynamic scope the answer changes with the call path, which is why dynamic scope is hard to read and cannot be type checked statically.</p>
<p><b>Conclusion.</b> Static: environment = text. Dynamic: environment = call stack.</p>`},
{q:'Compare C, Java, JavaScript and Python on binding time (compile, run, load and link time) and on block, global and nested scope.',
 pts:['Compile time: C and Java int a = 10','Run time: JS and Python allow a = 10 then a = "ten"','Load time: C globals, Java static class init, JS script vars, Python module vars','Link time: C external refs, JVM linking, JS n/a, Python import resolution','Block scope error in C/Java/JS let; Python is function-scoped','Global readable in functions in all four','Nested: inner shadows outer; JS/Python inner functions read outer g','All four are lexically scoped: f/g prints 10'],
 model:`<p><b>Background.</b> Binding time is when an attribute is attached to a name; scope is where the name is visible (deck 6 summary tables).</p>
<p><b>Answer and solution.</b></p><table><tr><th></th><th>C</th><th>Java</th><th>JavaScript</th><th>Python</th></tr>
<tr><td>Compile time</td><td>int a = 10;</td><td>int a = 10;</td><td>n/a</td><td>n/a</td></tr><tr><td>Run time</td><td>n/a</td><td>n/a</td><td>let a=10; a="ten";</td><td>a=10; a="ten"</td></tr>
<tr><td>Load time</td><td>Global initialisation</td><td>Static class initialisation</td><td>Script variables loaded</td><td>Module-level variables</td></tr><tr><td>Link time</td><td>External references</td><td>JVM bytecode linking</td><td>n/a</td><td>Import resolution</td></tr></table>
<p><b>Scope:</b> using x after <code>{ int x=5; }</code> is an error in C, Java and JS (<code>let</code>); Python has function scope. A global g is readable inside f in all four. An inner declaration shadows an outer one, and JS/Python inner functions read the outer function's variables.</p>
<p><b>Scenario.</b> The f/g test (global x = 10, g declares x = 5 and calls f) prints <b>10</b> in all four languages.</p>
<p><b>How they combine.</b> C and Java bind types early (compile time), JS and Python late (run time), yet all four share static scope, so name lookup is predictable even where typing is dynamic.</p>
<p><b>Conclusion.</b> The languages differ mostly in <i>when</i> they bind types, not in <i>how</i> they resolve names.</p>`}
]};

const i=D.topics.findIndex(t=>t.noExam);
if(i<0)D.topics.push(T);else D.topics.splice(i,0,T);
})();
