# Simple HTTP Server

A lightweight web server built using Node.js's native HTTP module. It serves HTML pages directly from the local filesystem and automatically resolves URLs to their corresponding HTML files.

Designed as a simple project to understand how HTTP servers, URL handling, and filesystem operations work in Node.js without relying on external frameworks like Express.

## Features

- Built with native Node.js modules.
- No external dependencies required.
- Serves HTML pages directly from the filesystem.
- Automatically appends `.html` to URLs when the extension is missing.
- Supports a default homepage (`home.html`).
- Case-insensitive URL handling.
- Lightweight and easy to understand.

## Tech Stack

- **Node.js** – JavaScript runtime.
- **HTTP** – Handles incoming requests and outgoing responses.
- **FS** – Reads HTML files from the filesystem.
- **Path** – Constructs file paths.

## Project Structure

```text
project/
├── server.js
├── home.html
├── about.html
├── contact.html
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your system.
- A web browser.

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd <project-folder>
```

### Start the Server

Run the following command:

```bash
node server.js
```

The server will start listening on port `6969`.

```text
listening on port 6969
```

## Usage

Open your browser and visit:

**http://localhost:6969**

The server will automatically serve `home.html`.

### Available Routes

| URL | File Served |
|---|---|
| `/` | `home.html` |
| `/about` | `about.html` |
| `/about.html` | `about.html` |
| `/contact` | `contact.html` |
| `/contact.html` | `contact.html` |

To add a new page, simply create another HTML file inside the project directory.

For example, creating `projects.html` allows you to access it through:

- `http://localhost:6969/projects`
- `http://localhost:6969/projects.html`

## How It Works

1. Creates an HTTP server using Node.js's built-in `http` module.
2. Receives incoming HTTP requests.
3. Converts the requested URL to lowercase.
4. Resolves the URL to the corresponding HTML file.
5. Automatically appends `.html` if the requested URL does not contain the extension.
6. Reads the requested file using `fs.readFile()`.
7. Sends the file content as an HTTP response.
8. Returns an error response if the requested file cannot be found.

## Future Improvements

- Implement proper `404 Not Found` responses.
- Support CSS, JavaScript, images, and other static assets.
- Add MIME type detection.
- Improve URL parsing and path security.
- Handle different HTTP methods.
- Add custom routing and middleware support.

## Learning Goals

This project helps explore:

- HTTP request and response handling.
- Node.js core modules.
- Asynchronous filesystem operations.
- URL-to-file routing.
- Basic web server architecture.

## License

This project is open-source and available for educational and personal use.

---

**Built with Node.js**
