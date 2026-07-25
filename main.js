const path = require('path');
const fs = require('fs');
const os = require('os');
const EventEmitter = require('events');
const zlib = require('zlib');
const { pipeline } = require('stream');

// 1. Write a function that logs the current file path and directory.
function logCurrentPath() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}
logCurrentPath();

// 2. Write a function that takes a file path and returns its file name.
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));

// 3. Write a function that builds a path from an object.
function buildPathFromObject(pathObj) {
  return path.format(pathObj);
}
console.log(buildPathFromObject({ dir: "/folder", name: "app", ext: ".js" }));

// 4. Write a function that returns the file extension from a given file path.
function getFileExtension(filePath) {
  return path.extname(filePath);
}
console.log(getFileExtension("/docs/readme.md"));

// 5. Write a function that parses a given path and returns its name and ext.
function parsePathDetails(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}
console.log(parsePathDetails("/home/app/main.js"));

// 6. Write a function that checks whether a given path is absolute.
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));

// 7. Write a function that joins multiple segments.
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

// 8. Write a function that resolves a relative path to an absolute one.
function resolveToAbsolute(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolveToAbsolute("./index.js"));

// 9. Write a function that joins two paths.
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// 10. Write a function that deletes a file asynchronously.
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) return;
    const fileName = path.basename(filePath);
    console.log(`The ${fileName} is deleted.`);
  });
}

// 11. Write a function that creates a folder synchronously.
function createFolderSync(folderPath) {
  try {
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
    return "Success";
  } catch (err) {
  }
}

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.
const eventEmitter = new EventEmitter();

eventEmitter.on('start', () => {
  console.log('Welcome event triggered!');
});
eventEmitter.emit('start');

// 13. Emit a custom "login" event with a username parameter.
eventEmitter.on('login', (username) => {
  console.log(`User logged in: ${username}`);
});

function emitLogin(username) {
  eventEmitter.emit('login', username);
}
emitLogin("muhammed sayed");

// 14. Read a file synchronously and log its contents.
function readFileSyncAndLog(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    console.log(`the file content => "${content}"`);
  } catch (err) {
  }
}

// 15. Write asynchronously to a file.
function writeToFileAsync(filePath, content) {
  fs.writeFile(filePath, content, 'utf8', (err) => {
    if (err) return;
    console.log("Async save");
  });
}

// 16. Check if a directory exists.
function checkDirectoryExists(dirPath) {
  return fs.existsSync(dirPath);
}

// 17. Write a function that returns the OS platform and CPU architecture.
function getSystemDetails() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}
console.log(getSystemDetails());

// 18. Use a readable stream to read a file in chunks and log each chunk.
function readFileChunks(filePath) {
  const readStream = fs.createReadStream(filePath, { encoding: 'utf8' });
  readStream.on('data', (chunk) => {
    console.log(chunk);
  });
}

// 19. Use readable and writable streams to copy content from one file to another.
function copyFileStreams(sourcePath, destPath) {
  const readStream = fs.createReadStream(sourcePath);
  const writeStream = fs.createWriteStream(destPath);

  readStream.pipe(writeStream);

  writeStream.on('finish', () => {
    console.log('File copied using streams');
  });
}

// 20. Create a pipeline that reads a file, compresses it, and writes it to another file.
function compressFilePipeline(sourcePath, destPath) {
  const readStream = fs.createReadStream(sourcePath);
  const gzipStream = zlib.createGzip();
  const writeStream = fs.createWriteStream(destPath);

  pipeline(readStream, gzipStream, writeStream, (err) => {
    if (!err) {
      console.log('File compressed successfully');
    }
  });
}
