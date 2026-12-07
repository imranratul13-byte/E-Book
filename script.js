
// =====================================
// LESSON DATA
// =====================================

const lessons = {

    html: {
        title: "HTML Lessons",
        description: "Learn the structure of web pages.",

        chapters: [
            {
                title: "Introduction to HTML",
                content: `
                    <h3>What is HTML?</h3>
                    <p>HTML stands for HyperText Markup Language. 
                    It is used to create the structure of web pages.</p>

                    <h3>Features of HTML</h3>
                    <ul>
                        <li>Easy to learn and understand.</li>
                        <li>Used to create web page structures.</li>
                        <li>Supports images, links and tables.</li>
                        <li>Works with CSS and JavaScript.</li>
                    </ul>

                    <h3>Example</h3>
                    <pre><code>&lt;h1&gt;Hello World&lt;/h1&gt;
&lt;p&gt;Welcome to HTML&lt;/p&gt;</code></pre>
                `
            },

            {
                title: "HTML Basic Structure",
                content: `
                    <h3>HTML Document Structure</h3>
                    <p>Every HTML document follows a standard structure.</p>

                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;My Website&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hello World&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

                    <p><strong>DOCTYPE:</strong> Defines the HTML version.</p>
                    <p><strong>Head:</strong> Contains page information.</p>
                    <p><strong>Body:</strong> Contains visible page content.</p>
                `
            },

            {
                title: "HTML Headings and Paragraphs",
                content: `
                    <h3>HTML Headings</h3>
                    <p>HTML provides six heading levels from H1 to H6.</p>

                    <pre><code>&lt;h1&gt;Heading One&lt;/h1&gt;
&lt;h2&gt;Heading Two&lt;/h2&gt;
&lt;h3&gt;Heading Three&lt;/h3&gt;</code></pre>

                    <h3>HTML Paragraph</h3>
                    <p>The paragraph tag is used to display text.</p>

                    <pre><code>&lt;p&gt;This is my first paragraph.&lt;/p&gt;</code></pre>
                `
            },

            {
                title: "HTML Links and Images",
                content: `
                    <h3>HTML Links</h3>
                    <p>The anchor tag creates hyperlinks.</p>

                    <pre><code>&lt;a href="https://www.google.com"&gt;
    Visit Google
&lt;/a&gt;</code></pre>

                    <h3>HTML Images</h3>
                    <p>The image tag displays pictures.</p>

                    <pre><code>&lt;img src="photo.jpg" alt="My Photo"&gt;</code></pre>
                `
            },

            {
                title: "HTML Forms and Tables",
                content: `
                    <h3>HTML Forms</h3>
                    <p>Forms collect information from users.</p>

                    <pre><code>&lt;form&gt;
    &lt;label&gt;Username:&lt;/label&gt;
    &lt;input type="text"&gt;

    &lt;label&gt;Email:&lt;/label&gt;
    &lt;input type="email"&gt;

    &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;</code></pre>

                    <h3>HTML Tables</h3>
                    <p>Tables display information in rows and columns.</p>

                    <pre><code>&lt;table&gt;
    &lt;tr&gt;
        &lt;th&gt;Name&lt;/th&gt;
        &lt;th&gt;Age&lt;/th&gt;
    &lt;/tr&gt;
    &lt;tr&gt;
        &lt;td&gt;Imran&lt;/td&gt;
        &lt;td&gt;25&lt;/td&gt;
    &lt;/tr&gt;
&lt;/table&gt;</code></pre>
                `
            }
        ]
    },

    css: {
        title: "CSS Lessons",
        description: "Learn how to style and design websites.",

        chapters: [
            {
                title: "Introduction to CSS",
                content: `
                    <h3>What is CSS?</h3>
                    <p>CSS stands for Cascading Style Sheets.
                    It is used to style HTML elements.</p>

                    <h3>CSS Example</h3>
                    <pre><code>h1 {
    color: blue;
    font-size: 30px;
}</code></pre>

                    <p>CSS controls colors, fonts, spacing and layouts.</p>
                `
            },

            {
                title: "CSS Selectors",
                content: `
                    <h3>What are CSS Selectors?</h3>
                    <p>Selectors identify which HTML elements should be styled.</p>

                    <pre><code>/* Element selector */
p {
    color: red;
}

/* Class selector */
.title {
    color: blue;
}

/* ID selector */
#header {
    background: black;
}</code></pre>
                `
            },

            {
                title: "CSS Colors and Backgrounds",
                content: `
                    <h3>CSS Colors</h3>
                    <p>CSS supports named colors, HEX, RGB and HSL colors.</p>

                    <pre><code>h1 {
    color: red;
}

body {
    background-color: lightblue;
}</code></pre>

                    <h3>Background Image</h3>
                    <pre><code>body {
    background-image: url("image.jpg");
    background-size: cover;
}</code></pre>
                `
            },

            {
                title: "CSS Box Model",
                content: `
                    <h3>CSS Box Model</h3>
                    <p>Every HTML element is treated as a box.</p>

                    <ul>
                        <li>Content</li>
                        <li>Padding</li>
                        <li>Border</li>
                        <li>Margin</li>
                    </ul>

                    <pre><code>.box {
    width: 200px;
    padding: 20px;
    border: 2px solid black;
    margin: 10px;
}</code></pre>
                `
            },

            {
                title: "CSS Flexbox and Grid",
                content: `
                    <h3>Flexbox</h3>
                    <p>Flexbox is used to create flexible layouts.</p>

                    <pre><code>.container {
    display: flex;
    justify-content: center;
    align-items: center;
}</code></pre>

                    <h3>CSS Grid</h3>
                    <pre><code>.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}</code></pre>
                `
            }
        ]
    },

    js: {
        title: "JavaScript Lessons",
        description: "Learn programming and interactive web development.",

        chapters: [
            {
                title: "Introduction to JavaScript",
                content: `
                    <h3>What is JavaScript?</h3>
                    <p>JavaScript is a programming language used to
                    make web pages interactive.</p>

                    <h3>Example</h3>
                    <pre><code>console.log("Hello World");</code></pre>

                    <p>JavaScript works with HTML and CSS.</p>
                `
            },

            {
                title: "Variables and Data Types",
                content: `
                    <h3>JavaScript Variables</h3>
                    <p>Variables store data values.</p>

                    <pre><code>let name = "Imran";
const age = 25;
var city = "Dhaka";</code></pre>

                    <h3>Data Types</h3>
                    <ul>
                        <li>String</li>
                        <li>Number</li>
                        <li>Boolean</li>
                        <li>Undefined</li>
                        <li>Null</li>
                        <li>Object</li>
                    </ul>
                `
            },

            {
                title: "JavaScript Operators",
                content: `
                    <h3>Operators</h3>
                    <p>Operators perform operations on values.</p>

                    <pre><code>let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);</code></pre>

                    <p>JavaScript also supports comparison and logical operators.</p>
                `
            },

            {
                title: "Conditions and Loops",
                content: `
                    <h3>If Else Condition</h3>
                    <pre><code>let age = 20;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}</code></pre>

                    <h3>For Loop</h3>
                    <pre><code>for (let i = 1; i <= 5; i++) {
    console.log(i);
}</code></pre>
                `
            },

            {
                title: "Functions and DOM",
                content: `
                    <h3>JavaScript Functions</h3>
                    <pre><code>function greet() {
    alert("Hello Imran!");
}

greet();</code></pre>

                    <h3>DOM Manipulation</h3>
                    <p>The DOM allows JavaScript to change HTML elements.</p>

                    <pre><code>document.getElementById("demo")
    .innerHTML = "Hello World";</code></pre>
                `
            }
        ]
    }

};


// =====================================
// GET HTML ELEMENTS
// =====================================

const popup = document.getElementById("popup");
const popupBtn = document.getElementById("popup-btn");

const lessonButtons = document.querySelectorAll(".lesson-btn");
const chapterList = document.getElementById("chapter-list");

const welcomeSection = document.getElementById("welcome-section");
const lessonSection = document.getElementById("lesson-content");

const lessonTitle = document.getElementById("lesson-title");
const lessonDescription = document.getElementById("lesson-description");

const chapterTitle = document.getElementById("chapter-title");
const chapterContent = document.getElementById("chapter-content");

const chapterNumber = document.getElementById("chapter-number");
const chapterSubject = document.getElementById("chapter-subject");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const chapterCounter = document.getElementById("chapter-counter");

const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

const chapterSearch = document.getElementById("chapter-search");
const noResults = document.getElementById("no-results");

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");


// =====================================
// CURRENT LESSON INFORMATION
// =====================================

let currentLesson = "html";
let currentChapter = 0;

// Save viewed chapters in browser
let completedChapters = JSON.parse(
    localStorage.getItem("completedChapters") || "[]"
);


// =====================================
// WELCOME POPUP
// =====================================

function closePopup() {
    popup.classList.add("hide");
}

popupBtn.addEventListener("click", closePopup);


// =====================================
// SELECT SUBJECT
// =====================================

function selectLesson(subject) {

    if (!lessons[subject]) return;

    currentLesson = subject;
    currentChapter = 0;

    lessonButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.lesson === subject
        );
    });

    lessonTitle.textContent = lessons[subject].title;
    lessonDescription.textContent = lessons[subject].description;

    welcomeSection.hidden = true;
    lessonSection.hidden = false;

    chapterSearch.value = "";

    renderChapters();
    showChapter(0);

    sidebar.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
}


// Subject button events

lessonButtons.forEach(button => {

    button.addEventListener("click", () => {
        selectLesson(button.dataset.lesson);
    });

});


// Explore subject cards

document.querySelectorAll("[data-subject]").forEach(button => {

    button.addEventListener("click", () => {
        selectLesson(button.dataset.subject);
    });

});


// =====================================
// DISPLAY CHAPTER LIST
// =====================================

function renderChapters(filter = "") {

    chapterList.innerHTML = "";

    const chapters = lessons[currentLesson].chapters;

    let filteredChapters = chapters
        .map((chapter, index) => ({ ...chapter, index }))
        .filter(chapter =>
            chapter.title.toLowerCase().includes(filter.toLowerCase())
        );

    noResults.hidden = filteredChapters.length !== 0;

    filteredChapters.forEach(chapter => {

        const li = document.createElement("li");

        const button = document.createElement("button");

        button.className = "chapter-item";

        button.textContent =
            `${String(chapter.index + 1).padStart(2, "0")}. ${chapter.title}`;

        button.classList.toggle(
            "active",
            chapter.index === currentChapter
        );

        button.addEventListener("click", () => {

            showChapter(chapter.index);

            sidebar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        });

        li.appendChild(button);
        chapterList.appendChild(li);

    });

}


// =====================================
// DISPLAY SELECTED CHAPTER
// =====================================

function showChapter(index) {

    const chapters = lessons[currentLesson].chapters;

    if (index < 0 || index >= chapters.length) return;

    currentChapter = index;

    const chapter = chapters[index];

    chapterTitle.textContent = chapter.title;
    chapterContent.innerHTML = chapter.content;

    chapterNumber.textContent =
        `CHAPTER ${String(index + 1).padStart(2, "0")}`;

    chapterSubject.textContent =
        currentLesson.toUpperCase();

    chapterCounter.textContent =
        `${index + 1} / ${chapters.length}`;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === chapters.length - 1;

    // Save viewed chapter

    const chapterId = `${currentLesson}-${index}`;

    if (!completedChapters.includes(chapterId)) {

        completedChapters.push(chapterId);

        localStorage.setItem(
            "completedChapters",
            JSON.stringify(completedChapters)
        );

    }

    renderChapters(chapterSearch.value);

    updateProgress();

}


// =====================================
// PREVIOUS AND NEXT CHAPTER
// =====================================

prevBtn.addEventListener("click", () => {

    if (currentChapter > 0) {
        showChapter(currentChapter - 1);
    }

});

nextBtn.addEventListener("click", () => {

    const total = lessons[currentLesson].chapters.length;

    if (currentChapter < total - 1) {
        showChapter(currentChapter + 1);
    }

});


// =====================================
// SEARCH CHAPTERS
// =====================================

chapterSearch.addEventListener("input", () => {

    renderChapters(chapterSearch.value);

});


// =====================================
// UPDATE LEARNING PROGRESS
// =====================================

function updateProgress() {

    let totalChapters = 0;

    Object.values(lessons).forEach(subject => {
        totalChapters += subject.chapters.length;
    });

    const completed = completedChapters.length;

    const percentage = Math.round(
        (completed / totalChapters) * 100
    );

    progressFill.style.width = `${percentage}%`;

    progressText.textContent =
        `${percentage}% Completed (${completed}/${totalChapters})`;

}


// =====================================
// START LEARNING BUTTON
// =====================================

document.getElementById("start-learning")
    .addEventListener("click", () => {

        selectLesson("html");

    });


// =====================================
// BACK TO HOME
// =====================================

document.getElementById("back-home")
    .addEventListener("click", () => {

        lessonSection.hidden = true;
        welcomeSection.hidden = false;

        lessonButtons.forEach(button => {
            button.classList.remove("active");
        });

        sidebar.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");

    });


// =====================================
// MOBILE SIDEBAR
// =====================================

menuToggle.addEventListener("click", () => {

    const isOpen = sidebar.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// =====================================
// INITIALIZE PROJECT
// =====================================

updateProgress();
renderChapters();
showChapter(0);

