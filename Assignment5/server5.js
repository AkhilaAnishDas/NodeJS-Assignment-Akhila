// 5. Personal Portfolio Server

const http = require("http");

const server = http.createServer((req, res) => {

    let content = "";

    if (req.url === "/") {
        content = `
            <h1>Home</h1>
            <p>Welcome to Akhila's personal portfolio.</p>
        `;
    } 
    else if (req.url === "/about") {
        content = `
            <h1>About Me</h1>
            <p>I am a student learning web development and Node.js.</p>
        `;
    } 
    else if (req.url === "/skills") {
        content = `
            <h1>Skills</h1>
            <p>HTML, CSS, JavaScript, Node.js</p>
        `;
    } 
    else if (req.url === "/projects") {
        content = `
            <h1>Projects</h1>
            <p>My projects and practical work.</p>
        `;
    } 
    else if (req.url === "/contact") {
        content = `
            <h1>Contact Details</h1>
            <p>Email: 2025.akhilaa@isu.ac.in</p>
        `;
    } 
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page Not Found</h1>");
        return;
    }

    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My Portfolio</title>
        </head>
        <body>

            <nav>
                <a href="/">Home</a> |
                <a href="/about">About</a> |
                <a href="/skills">Skills</a> |
                <a href="/projects">Projects</a> |
                <a href="/contact">Contact</a>
            </nav>

            ${content}

        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});