````markdown
# Node.js Practical Assignments 🚀

This repository contains five practical assignments completed using Node.js and the built-in HTTP module. Each assignment demonstrates a different concept, including HTTP servers, HTML responses, JSON APIs, route handling, and a personal portfolio server.

## 📌 Assignment 1 — Basic HTTP Server

A basic HTTP server is created using Node.js.

### Features
- Uses the built-in `http` module.
- Runs on port `3000`.
- Displays a welcome message in the browser.
- Displays the server status in the terminal.

### Files

```text
Assignment1/
├── server1.js
└── Basic HTTP Server .png
````

---

## 📌 Assignment 2 — HTML Response Server

An HTTP server is created to return an HTML response to the browser.

### Features

* Returns HTML content.
* Uses the appropriate `Content-Type`.
* Displays a Student Portal.
* Includes student name, course, college, and a welcome message.

### Files

```text
Assignment2/
├── server2.js
└── HTML Response Server.png
```

---

## 📌 Assignment 3 — Student JSON API

A simple JSON API is created using Node.js HTTP.

### Features

* Provides a `/student` route.
* Returns student information in JSON format.
* Uses the appropriate JSON content type.
* Handles invalid routes with a `404` response.

### Student API Response

```json
{
  "id": 101,
  "name": "John",
  "course": "BCA",
  "semester": 4,
  "city": "Mumbai"
}
```

### Files

```text
Assignment3/
├── server3.js
└── Student JSON API.png
```

---

## 📌 Assignment 4 — Route Handling Server

A Node.js server is created to handle multiple routes and return the appropriate response for each requested URL.

| Route         | Response             |
| ------------- | -------------------- |
| `/`           | Welcome to Home Page |
| `/about`      | About Us             |
| `/contact`    | Contact Information  |
| `/services`   | Our Services         |
| Invalid route | 404 - Page Not Found |

### Files

```text
Assignment4/
├── Route Handling Server1.png
├── Route Handling Server2.png
├── Route Handling Server3.png
├── Route Handling Server4.png
├── Route Handling Server5.png
└── server4.js
```

---

## 📌 Assignment 5 — Personal Portfolio Server

A personal portfolio server is created using Node.js HTTP with multiple pages and navigation links.

### Routes

| Route       | Page            |
| ----------- | --------------- |
| `/`         | Home            |
| `/about`    | About Me        |
| `/skills`   | Skills          |
| `/projects` | Projects        |
| `/contact`  | Contact Details |

### Features

* HTML response for each route.
* Navigation links between portfolio pages.
* Relevant content for each section.
* `404 - Page Not Found` response for invalid routes.

### Files

```text
Assignment5/
├── Personal Portfolio Server1.png
├── Personal Portfolio Server2.png
├── Personal Portfolio Server3.png
├── Personal Portfolio Server4.png
├── Personal Portfolio Server5.png
└── server5.js
```

---

## 📸 Screenshots

Browser screenshots for each assignment are included inside their respective assignment folders. They demonstrate the output of the implemented servers, routes, and pages.

---

## ▶️ How to Run

Make sure Node.js is installed on your system.

Navigate to the required assignment folder and run the corresponding JavaScript file.

### Example

```bash
cd Assignment1
node server1.js
```

The server will run at:

```text
http://localhost:3000
```

For the other assignments, navigate to the respective folder and run its JavaScript file.

```bash
cd Assignment2
node server2.js
```

```bash
cd Assignment3
node server3.js
```

```bash
cd Assignment4
node server4.js
```

```bash
cd Assignment5
node server5.js
```

Open the required route in a web browser to view the output.

---

## 🛠️ Technologies Used

* Node.js
* JavaScript
* HTTP
* HTML
* JSON

---

## 📂 Project Structure

```text
NODEJS-ASSIGNMENT~AKHILA/
│
├── Assignment1/
│   ├── Basic HTTP Server .png
│   └── server1.js
│
├── Assignment2/
│   ├── HTML Response Server.png
│   └── server2.js
│
├── Assignment3/
│   ├── server3.js
│   └── Student JSON API.png
│
├── Assignment4/
│   ├── Route Handling Server1.png
│   ├── Route Handling Server2.png
│   ├── Route Handling Server3.png
│   ├── Route Handling Server4.png
│   ├── Route Handling Server5.png
│   └── server4.js
│
├── Assignment5/
│   ├── Personal Portfolio Server1.png
│   ├── Personal Portfolio Server2.png
│   ├── Personal Portfolio Server3.png
│   ├── Personal Portfolio Server4.png
│   ├── Personal Portfolio Server5.png
│   └── server5.js
│
└── README.MD
```

## 👩‍💻 Author

**Akhila Anish Das** <br>
**Roll no: 150096725016** <br>
**Larry Page 2025-29**