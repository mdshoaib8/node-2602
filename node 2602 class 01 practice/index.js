/* 
const EventEmitter = require('events');
const event = new EventEmitter();

function one(){
    console.log("Function - 1");
}

function two(){
    console.log("Function - 2");
}

function three(){
    console.log("Function - 3\n");
}

event.on("listener_1", one);
event.on("listener_1", two);
event.on("listener_1", three);

event.emit("listener_1");

event.removeListener("listener_1", two);

event.emit("listener_1");
 */

/* 
const display = () => {
    console.log("Task - 2");
}

console.log("Task - 1");
setTimeout(display, 2000);
console.log("Task - 3");
 */

/* 
const fs = require('fs/promises');

async function readFile() {
    console.log("Start reading...");
    const data = await fs.readFile('file.txt', 'utf8');
    console.log('File content: ', data);
    console.log('Finished reading.');
}

readFile();
console.log('This is the end of the code.');
 */

const { EventEmitter } = require('events');
const event = new EventEmitter();

const one = (num1, num2) => { console.log(`${num1} + ${num2} = ${num1 + num2}`) };
const two = (num1, num2) => { console.log(`${num1} - ${num2} = ${num1 - num2}`) };
const three = (num1, num2) => { console.log(`${num1} * ${num2} = ${num1 * num2}`) };

event.on("abc", one);
event.on("abc", two);
event.on("abc", three);

event.removeListener("abc", one);
event.emit("abc", 5, 2);