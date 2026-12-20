// program - 1
/* 
const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
    console.log('hello, world!');
});

server.listen(port, () => {
    console.log(`Server is running. url: http://localhost:${port}`);
});
 */




// program - 2
/* 
const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
    console.log('1 request is received.');
    res.end("This is a response.");
})

server.listen(port, () => {
    console.log(`Server is running at port: ${port}`);
})
 */


// program - 3
/* 
const http = require('http');
const port = 2000;
const html = `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fun</title>
</head>

<body style="height: 100vh;">
    <div
        style="width: 300px; display: flex; justify-content: center; align-items: center; background-color: whitesmoke; border-radius: 5px;">
        <h1 style="">Mohammad Shoaib</h1>
        <p>
            This is Mohammad Shoaib from server.
        </p>
    </div>

</body>

</html>`;
const server = http.createServer((req, res) => {
    console.log(req.url);
    res.end(html);
})

server.listen(port, () => {
    console.log(`Server is running at port: ${port}`);
})
 */

// program - 4
/* 
const http = require('http');
const port = 2000;
const html = `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fun</title>
</head>

<body style="height: 100vh;">
    <div
        style="width: 300px; display: flex; justify-content: center; align-items: center; background-color: whitesmoke; border-radius: 5px;">
        <h1 style="">Mohammad Shoaib</h1>
        <p>
            This is Mohammad Shoaib from server.
        </p>
    </div>

</body>

</html>`;
const server = http.createServer((req, res) => {
    console.log(req.url);
    res.end(html);
})

server.listen(port, () => {
    console.log(`Server is running at port: ${port}`);
})
 */


// program - 5
/* 
const http = require('http');
const port = 2000;

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.end("Home Route")
    } else if (req.url === "/about") {
        res.end("About Route")
    } else if (req.url === "/contact") {
        res.end("Contact Route");
    } else {
        res.end("501 Error!");
    }
})

server.listen(port, () => {
    console.log(`Server is running at port: ${port}`);
})
 */

/* 
// program - 6
const http = require('http');
const port = 2000;

const server = http.createServer((req, res) => {
    req.on('data', (chunk) => {
        console.log(chunk.toString());
    });
    req.on('end', () => {
        res.end("Data received successfully.");
    });
})

server.listen(port, () => {
    console.log(`Server is running at port: ${port}`);
})

 */