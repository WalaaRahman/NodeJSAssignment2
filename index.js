const path = require('node:path')
const fs = require('node:fs')
const os = require("os");
const { EventEmitter } = require('node:events')
let event = new EventEmitter()
//1. Write a function that logs the current file path and directory.

function logPath() {
    console.log("File :", __filename);
    console.log("Directory:", __dirname);
}
logPath()

//2. Write a function that takes a file path and returns its file name.
let filePath = __filename
function filePathFunc(file) {
    console.log(path.basename(file));

}
filePathFunc(filePath)

//3. Write a function that builds a path from an object

let filePathObject = path.parse(__filename)
function pathObject(obj) {
    console.log(obj);

    console.log(path.format(obj));

}
pathObject(filePathObject)

//4. Write a function that returns the file extension from a given file path.
function extName() {
    console.log(path.extname(__filename))
}
extName()

//5. Write a function that parses a given path and returns its name and ext.
function parsePath(filePath) {
    let { name, ext } = path.parse(filePath)
    console.log({ name, ext });

}
parsePath(__filename)

//6. Write a function that checks whether a given path is absolute.
function checkAbsolute(filePath) {
    console.log(path.isAbsolute(filePath));

}
checkAbsolute(__filename)

//7. Write a function that joins multiple segments.

function joinSegments(...segments) {
    console.log(path.join(...segments));

}
joinSegments("Src", "copmponents", "App.js")

//8. Write a function that resolves a relative path to an absolute one.
function relativeToAbsolute(relativePath) {
    console.log("Absolute Path --->", path.resolve(relativePath));

}
relativeToAbsolute('./index.js')

//9. Write a function that joins two paths.
function joinFolders(...params) {
    console.log(path.join(...params));

}
joinFolders('folder1', 'folder2/file.txt')


//10. Write a function that deletes a file asynchronously.

fs.writeFile('data.txt', "\nHello World", { flag: 'a' }, (err) => {
    if (err) {
        console.log('Write to File Error', err);
    }
})

function deleteFile(filePath) {
    if (fs.existsSync(path.resolve(filePath))) {
        fs.unlink(path.resolve(filePath), (err) => {
            if (err) {
                console.log("Unlink Error", err);
            }
            else {
                console.log("File Deleted Successfully");

            }

        })
    }
}
deleteFile('./data.tx')


//11. Write a function that creates a folder synchronously.

function createFolder(folderName) {
    try {
        fs.mkdirSync(folderName, { recursive: true })
        return "Success"

    } catch (error) {
        return error
    }
}

let folderCreated = createFolder("Src")
console.log(folderCreated);


//12. Create an event emitter that listens for a "start" event and logs a welcome message.

event.on('start', () => {
    console.log('Welcome event triggered!');

})
event.emit('start')


//13. Emit a custom "login" event with a username parameter.
event.on('login', (userName) => {
    console.log(`“User logged in: ${userName}”`);

})
event.emit('login', "Ahmed")

//14. Read a file synchronously and log its contents.

let data = fs.readFileSync(path.resolve('./data.txt'), { encoding: 'utf-8' })
console.log("Read File Data: ", data);


//15. Write asynchronously to a file.
fs.writeFile("async.txt", "Async Save", (err) => {
    if (err) {
        console.log("From writing to file", err);
    }
})

//16. Check if a directory exists.
function fileExists(filePath) {
    console.log(fs.existsSync(path.resolve(filePath)));

}
fileExists('./async.txt')
fileExists('./data2.txt')


//17. Write a function that returns the OS platform and CPU architecture.

function osInfo() {
   console.log(  {
        Platform: os.platform(),
        Arch: os.arch()
    });
   
}
osInfo()