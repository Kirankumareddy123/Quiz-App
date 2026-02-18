const questionBank = {
    javascript: [
        {
            question: "What does JavaScript primarily run on?",
            options: ["Server only", "Browser and Server", "Database", "Operating System"],
            correct: 1
        },
        {
            question: "Which company developed JavaScript?",
            options: ["Microsoft", "Netscape", "Oracle", "Google"],
            correct: 1
        },
        {
            question: "What is the correct syntax for referring to an external JavaScript file?",
            options: ["<script href='app.js'>", "<script name='app.js'>", "<script src='app.js'>", "<script file='app.js'>"],
            correct: 2
        },
        {
            question: "Which JavaScript method is used to access an HTML element by id?",
            options: ["getElement(id)", "getElementById(id)", "getElementByName(id)", "findElement(id)"],
            correct: 1
        },
        {
            question: "What is the correct way to write a JavaScript array?",
            options: ["var colors = (1:'red', 2:'green')", "var colors = 'red', 'green'", "var colors = ['red', 'green']", "var colors = {1='red'}"],
            correct: 2
        },
        {
            question: "Which operator is used to assign a value to a variable?",
            options: ["*", "=", "-", "x"],
            correct: 1
        },
        {
            question: "What will 'typeof null' return in JavaScript?",
            options: ["null", "undefined", "object", "number"],
            correct: 2
        },
        {
            question: "Which method is used to parse a string to an integer?",
            options: ["parseInt()", "parseFloat()", "toInteger()", "Number()"],
            correct: 0
        },
        {
            question: "What does 'NaN' stand for?",
            options: ["Not a Null", "Not a Number", "New and Null", "Null and Number"],
            correct: 1
        },
        {
            question: "Which keyword is used to declare a constant in JavaScript?",
            options: ["var", "let", "const", "constant"],
            correct: 2
        },
        {
            question: "What is a closure in JavaScript?",
            options: ["A loop structure", "A function with access to outer scope", "A class method", "An array method"],
            correct: 1
        },
        {
            question: "Which method adds an element to the end of an array?",
            options: ["push()", "pop()", "shift()", "unshift()"],
            correct: 0
        }
    ],
    html: [
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks Text Markup"],
            correct: 0
        },
        {
            question: "Which HTML tag is used for the largest heading?",
            options: ["<heading>", "<h6>", "<h1>", "<head>"],
            correct: 2
        },
        {
            question: "What is the correct HTML element for inserting a line break?",
            options: ["<break>", "<lb>", "<br>", "<newline>"],
            correct: 2
        },
        {
            question: "Which HTML attribute specifies an alternate text for an image?",
            options: ["title", "alt", "src", "longdesc"],
            correct: 1
        },
        {
            question: "Which HTML element defines the title of a document?",
            options: ["<meta>", "<head>", "<title>", "<header>"],
            correct: 2
        },
        {
            question: "What is the correct HTML for creating a hyperlink?",
            options: ["<a url='url'>link</a>", "<a href='url'>link</a>", "<link href='url'>", "<a>url</a>"],
            correct: 1
        },
        {
            question: "Which HTML element is used to define an unordered list?",
            options: ["<ol>", "<list>", "<ul>", "<li>"],
            correct: 2
        },
        {
            question: "What is the correct HTML for making a text input field?",
            options: ["<input type='text'>", "<textfield>", "<input type='textfield'>", "<text>"],
            correct: 0
        },
        {
            question: "Which HTML element defines navigation links?",
            options: ["<navigate>", "<nav>", "<navigation>", "<links>"],
            correct: 1
        },
        {
            question: "What is the correct HTML for making a checkbox?",
            options: ["<check>", "<input type='check'>", "<input type='checkbox'>", "<checkbox>"],
            correct: 2
        },
        {
            question: "Which HTML element is used to specify a footer?",
            options: ["<bottom>", "<section>", "<footer>", "<foot>"],
            correct: 2
        },
        {
            question: "What does the <canvas> element do?",
            options: ["Creates a table", "Draws graphics", "Embeds video", "Creates forms"],
            correct: 1
        }
    ],
    css: [
        {
            question: "What does CSS stand for?",
            options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
            correct: 1
        },
        {
            question: "Which CSS property is used to change the text color?",
            options: ["text-color", "font-color", "color", "text-style"],
            correct: 2
        },
        {
            question: "Which HTML tag is used to define an internal style sheet?",
            options: ["<css>", "<script>", "<style>", "<link>"],
            correct: 2
        },
        {
            question: "Which property is used to change the background color in CSS?",
            options: ["bgcolor", "background-color", "color-background", "bg-color"],
            correct: 1
        },
        {
            question: "How do you select an element with id 'header' in CSS?",
            options: [".header", "#header", "*header", "header"],
            correct: 1
        },
        {
            question: "Which CSS property controls the text size?",
            options: ["text-size", "font-style", "text-style", "font-size"],
            correct: 3
        },
        {
            question: "How do you make text bold in CSS?",
            options: ["font-weight: bold", "text-style: bold", "font: bold", "text-weight: bold"],
            correct: 0
        },
        {
            question: "Which property is used to change the font of an element?",
            options: ["font-family", "font-style", "font-weight", "text-font"],
            correct: 0
        },
        {
            question: "How do you display a border like this: top thick, bottom thin?",
            options: ["border-width: thick thin", "border-width: thin thick", "border: thick thin", "border-top-bottom: thick thin"],
            correct: 0
        },
        {
            question: "Which CSS property is used to create space between elements?",
            options: ["padding", "margin", "spacing", "border"],
            correct: 1
        },
        {
            question: "What is the default value of the position property?",
            options: ["relative", "fixed", "absolute", "static"],
            correct: 3
        },
        {
            question: "Which property is used to make text italic?",
            options: ["font-style: italic", "text-style: italic", "font: italic", "text-decoration: italic"],
            correct: 0
        }
    ],
    python: [
        {
            question: "What is Python?",
            options: ["A snake", "A programming language", "A database", "An operating system"],
            correct: 1
        },
        {
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "def", "func", "define"],
            correct: 1
        },
        {
            question: "What is the correct file extension for Python files?",
            options: [".python", ".pt", ".py", ".pyt"],
            correct: 2
        },
        {
            question: "Which method is used to add an element to a list?",
            options: ["add()", "append()", "insert()", "push()"],
            correct: 1
        },
        {
            question: "What is the output of: print(2 ** 3)?",
            options: ["6", "8", "9", "5"],
            correct: 1
        },
        {
            question: "Which of these is NOT a Python data type?",
            options: ["list", "dictionary", "tuple", "array"],
            correct: 3
        },
        {
            question: "How do you start a comment in Python?",
            options: ["//", "#", "/*", "--"],
            correct: 1
        },
        {
            question: "What does 'len()' function do?",
            options: ["Returns length", "Creates list", "Deletes item", "Sorts data"],
            correct: 0
        },
        {
            question: "Which operator is used for floor division?",
            options: ["/", "//", "%", "**"],
            correct: 1
        },
        {
            question: "What is the correct way to create a dictionary?",
            options: ["dict = []", "dict = ()", "dict = {}", "dict = <>"],
            correct: 2
        },
        {
            question: "Which keyword is used for exception handling?",
            options: ["catch", "except", "error", "handle"],
            correct: 1
        },
        {
            question: "What does 'self' represent in Python classes?",
            options: ["The class itself", "The instance", "A variable", "A method"],
            correct: 1
        }
    ],
    react: [
        {
            question: "What is React?",
            options: ["A JavaScript library", "A programming language", "A database", "A framework"],
            correct: 0
        },
        {
            question: "What is JSX?",
            options: ["JavaScript XML", "Java Syntax Extension", "JSON Extension", "JavaScript Extra"],
            correct: 0
        },
        {
            question: "Which method is used to update state in React?",
            options: ["updateState()", "setState()", "changeState()", "modifyState()"],
            correct: 1
        },
        {
            question: "What are React Hooks?",
            options: ["Functions to use state in functional components", "Class methods", "CSS properties", "HTML tags"],
            correct: 0
        },
        {
            question: "Which hook is used for side effects?",
            options: ["useState", "useEffect", "useContext", "useReducer"],
            correct: 1
        },
        {
            question: "What is the virtual DOM?",
            options: ["A copy of real DOM", "A database", "A server", "A browser"],
            correct: 0
        },
        {
            question: "Which company developed React?",
            options: ["Google", "Facebook", "Microsoft", "Amazon"],
            correct: 1
        },
        {
            question: "What is a React component?",
            options: ["A function or class", "A variable", "A loop", "A condition"],
            correct: 0
        },
        {
            question: "What does 'props' stand for?",
            options: ["Properties", "Proposals", "Protocols", "Programs"],
            correct: 0
        },
        {
            question: "Which method is called when a component is removed?",
            options: ["componentWillUnmount", "componentDidMount", "componentWillMount", "componentRemove"],
            correct: 0
        },
        {
            question: "What is Redux?",
            options: ["State management library", "A database", "A CSS framework", "A testing tool"],
            correct: 0
        },
        {
            question: "What is the purpose of keys in React lists?",
            options: ["Identify elements uniquely", "Style elements", "Add events", "Create loops"],
            correct: 0
        }
    ]
};

const subjects = [
    { id: 'javascript', name: 'JavaScript', icon: '⚡', color: '#f7df1e' },
    { id: 'html', name: 'HTML', icon: '🌐', color: '#e34c26' },
    { id: 'css', name: 'CSS', icon: '🎨', color: '#264de4' },
    { id: 'python', name: 'Python', icon: '🐍', color: '#3776ab' },
    { id: 'react', name: 'React', icon: '⚛️', color: '#61dafb' }
];

let questions = [];
