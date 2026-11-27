// PAGE NAVIGATION

function showPage(pageId) {

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) {
        return;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    selectedPage.classList.add("active");

    if (pageId === "catalogue") {
        displayBooks(books);
    }

    window.scrollTo(0, 0);
}


// DEMO BOOK DATA

const books = [

    {subject:"Science", topic:"Physics", title:"Concepts of Physics", author:"H.C. Verma"},
    {subject:"Science", topic:"Chemistry", title:"Organic Chemistry", author:"Morrison"},
    {subject:"Science", topic:"Biology", title:"Biology", author:"Campbell"},
    {subject:"Science", topic:"Astronomy", title:"The Universe", author:"Stephen Hawking"},

    {subject:"Mathematics", topic:"Algebra", title:"Higher Algebra", author:"Hall and Knight"},
    {subject:"Mathematics", topic:"Geometry", title:"Geometry", author:"Euclid"},
    {subject:"Mathematics", topic:"Calculus", title:"Calculus", author:"James Stewart"},

    {subject:"Computer Science", topic:"Programming", title:"Python Programming", author:"John Zelle"},
    {subject:"Computer Science", topic:"Web Development", title:"HTML and CSS", author:"Jon Duckett"},
    {subject:"Computer Science", topic:"Database", title:"Database Systems", author:"Elmasri"},

    {subject:"English", topic:"Grammar", title:"English Grammar", author:"Wren and Martin"},
    {subject:"English", topic:"Literature", title:"Selected Stories", author:"Various Authors"},

    {subject:"History", topic:"World History", title:"World History", author:"William McNeill"},
    {subject:"History", topic:"Indian History", title:"India's Ancient Past", author:"R.S. Sharma"},

    {subject:"Geography", topic:"Physical Geography", title:"Physical Geography", author:"Savindra Singh"},
    {subject:"Geography", topic:"World Geography", title:"World Geography", author:"Majid Husain"},

    {subject:"Commerce", topic:"Accounting", title:"Financial Accounting", author:"T.S. Grewal"},
    {subject:"Commerce", topic:"Economics", title:"Principles of Economics", author:"Mankiw"},

    {subject:"Literature", topic:"Poetry", title:"Selected Poems", author:"Various Authors"},
    {subject:"Literature", topic:"Novels", title:"Classic Novels", author:"Various Authors"},

    {subject:"General Knowledge", topic:"Current Affairs", title:"General Knowledge", author:"Manohar Pandey"},
    {subject:"Technology", topic:"Artificial Intelligence", title:"Artificial Intelligence", author:"Stuart Russell"}

];


// DISPLAY SUBJECTS

function displaySubjects() {

    const subjectList = [
        ...new Set(books.map(book => book.subject))
    ];

    const container = document.getElementById("subjects");

    container.innerHTML = "";

    subjectList.forEach(subject => {

        const count = books.filter(book =>
            book.subject === subject
        ).length;

        const card = document.createElement("div");

        card.className = "card subject";

        card.innerHTML = `
            <h3>${subject}</h3>
            <p>${count} Books</p>
            <p>Click to Explore</p>
        `;

        card.addEventListener("click", () => {
            selectSubject(subject);
        });

        container.appendChild(card);
    });

    const filter = document.getElementById("subjectFilter");

    subjectList.forEach(subject => {

        const option = document.createElement("option");

        option.value = subject;
        option.textContent = subject;

        filter.appendChild(option);
    });
}


// DISPLAY BOOKS

function displayBooks(list) {

    const container = document.getElementById("results");

    container.innerHTML = "";

    if (list.length === 0) {

        container.innerHTML =
            "<div class='card'>No books found.</div>";

    } else {

        list.forEach(book => {

            const card = document.createElement("div");

            card.className = "card book";

            card.innerHTML = `
                <h3>${book.title}</h3>
                <p><b>Author:</b> ${book.author}</p>
                <p><b>Subject:</b> ${book.subject}</p>
                <p><b>Topic:</b> ${book.topic}</p>
            `;

            container.appendChild(card);
        });
    }

    document.getElementById("bookCount").innerText =
        "Total Books Available: " + list.length;
}


// SELECT SUBJECT

function selectSubject(subject) {

    document.getElementById("subjectFilter").value = subject;

    const filtered = books.filter(book =>
        book.subject === subject
    );

    displayBooks(filtered);

    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });
}


// SEARCH BOOKS

function searchBooks() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = books.filter(book => {

        return (
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search) ||
            book.subject.toLowerCase().includes(search) ||
            book.topic.toLowerCase().includes(search)
        );

    });

    displayBooks(filtered);
}


// FILTER BOOKS

function filterBooks() {

    const subject = document.getElementById("subjectFilter").value;

    let filtered;

    if (subject === "all") {

        filtered = books;

    } else {

        filtered = books.filter(book =>
            book.subject === subject
        );
    }

    displayBooks(filtered);
}


// REGISTER FUNCTION

function registerUser(event) {

    event.preventDefault();

    const name = document.getElementById("regName").value.trim();

    const email = document.getElementById("regEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("regPassword").value;

    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {

        alert("Passwords do not match!");

        return;
    }

    let users = JSON.parse(
        localStorage.getItem("lexoraUsers") || "[]"
    );

    const exists = users.find(user =>
        user.email === email
    );

    if (exists) {

        alert("This email is already registered!");

        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem(
        "lexoraUsers",
        JSON.stringify(users)
    );

    alert("Registration Successful!");

    document.querySelector("#register form").reset();

    showPage("login");
}


// LOGIN FUNCTION

function loginUser(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    if (
        email === "demo@lexora.com" &&
        password === "12345"
    ) {

        alert("Welcome to Lexora Library!");

        document.getElementById("welcomeText").innerText =
            "Welcome, Demo Member!";

        showPage("catalogue");

        return;
    }

    const users = JSON.parse(
        localStorage.getItem("lexoraUsers") || "[]"
    );

    const user = users.find(u =>
        u.email === email && u.password === password
    );

    if (user) {

        alert("Login Successful!");

        document.getElementById("welcomeText").innerText =
            "Welcome, " + user.name + "!";

        showPage("catalogue");

    } else {

        alert("Invalid Email or Password!");

    }
}


// INITIALIZE WEBSITE

displaySubjects();

displayBooks(books);