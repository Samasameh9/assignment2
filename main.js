//part 1
//Question 1
//function that logs the current file path and directory
/*function printPaths(){
    console.log("file path :",__filename);
    console.log("directory path :",__dirname);   
}
printPaths()*/
//==================================================
//Question 2
// function takes a file path and return its file name
/*const path=require("node:path")
function getFileName(filePath){
return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));*/
//=================================================
//Question 3
// function that builds a path from an object
/*const path=require("node:path")
function buildPath(obj){
return path.format(obj)
}
console.log(buildPath({dir:"\\folder", name:"app", ext:".js"}));*/
//=================================================
//Question 4
//function that returns the file extension from a given file path
/*const path=require("node:path")
function getFileExtension(filePath){
return path.extname(filePath);
}
console.log(getFileExtension("/docs/readme.md"));*/
//=================================================
//Question 5
// function that parses a given path and returns its name and ext
/*const path=require("node:path")
function getNameAndExt(pathGiven){
const Name= path.parse(pathGiven).name
const Ext=path.parse(pathGiven).ext
return{Name,Ext}
}
console.log(getNameAndExt("/home/app/main.js"));*/
//================================================
//Question 6
//function that checks whether a given path is absolute
/*const path=require("node:path")
function check(pathGiven){
return path.isAbsolute(pathGiven)
}
console.log(check("/home/user/file.txt"));*/
//===============================================
//Question 7
// function that joins multiple segments
/*const path=require("node:path")
function joinSegments(){
    return path.join("src","components", "App.js")
}
console.log(joinSegments());*/
//===============================================
//Question 8
//function that resolves a relative path to an absolute one
/*const path=require("node:path")
function convertion(pathGiven){
    return path.resolve(pathGiven)
}
console.log(convertion("./index.js"));*/
//===============================================
//Question 9
//function that joins two paths
/*const path=require("node:path")
function joinPaths(path1,path2){
return path.join(path1,path2)
}
console.log(joinPaths("/folder1", "folder2/file.txt"));*/
//===============================================
// Question 10
// function that deletes a file asynchronously
/*const fs = require("node:fs");
const path = require("node:path");
const pathName = "file.txt";
const pathFile = path.resolve("./file.txt");
function deleteFile() {
  fs.unlink(pathFile, (error) => {
    if (error) {
      console.log(error);
    }
    console.log(`the ${pathName} is deleted`);
  });
}
deleteFile();*/
//=============================================
//Question 11
// function that creates a folder synchronously
/*function createFolder(pathFolder) {
  const fs = require("node:fs");
  try {
    fs.mkdirSync(pathFolder);
    console.log("success");
  } catch (error) {
    console.log(error);
  }
}
createFolder("./newFolder", "hello");*/
//===========================================
//Question 12
//event emitter that listens for a "start" event and logs a welcome message
/*const { EventEmitter } = require("node:events");
const event = new EventEmitter();
event.on("start", () => {
  try {
    console.log("welcome event triggered!");
  } catch (error) {
    console.log(error.message);
  }
});
event.emit("start");*/
//==========================================
//Question 13
//Emit a custom "login" event with a username parameter
/*const { EventEmitter } = require("node:events");
const event = new EventEmitter();
event.on("login", (username) => {
 try {
     console.log(`User logged in:${username}`);
 } catch (error) {
    console.log(error.message);
    
 }
});
event.emit("login","sama");*/
//=============================================
//Question 14
// Read a file synchronously and log its contents
/*const fs=require("node:fs")
function readFile(filePath) {
  try {
    console.log(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    console.log("Error:", error.message);
  }
}
readFile("./note.txt");*/
//=============================================
//Question 15
// Write asynchronously to a file
/*const fs = require("node:fs");
function writeFile(path, data) {
  fs.writeFile(path,data, (error) => {
    if (error) {
      console.log(error.message);
    }
    console.log("content:"+data);
  });
}
writeFile("./async.txt","Async save")*/
//===============================================
//Question 16
//Check if a file exists
/*const fs = require("node:fs");
function checkFile(path) {
  try {
    console.log(fs.existsSync(path));
  } catch (error) {
    console.log(error.message);
  }
}
checkFile("./note.txt");
//check if a directory exists
function checkDir(dirPath) {
  try {
    if (fs.existsSync(dirPath)) {
      console.log(fs.statSync(dirPath).isDirectory());
    } else {
      console.log(false);
    }
  } catch (error) {
    console.log(error.message);
  }
}
checkDir("./newFolder")*/
//============================================
//Question 17
// function that returns the OS platform and CPU architecture
/*const os = require("node:os");
function getSystemInfo() {
  return { platform: os.platform(), Arch: os.arch() };
}
console.log(getSystemInfo());*/
//============================================
//Question 18
// Use a readable stream to read a file in chunks and log each chunk
/*const fs = require("node:fs");
const path = require("node:path");
const readStream = fs.createReadStream(path.resolve("./big.txt"), {
  highWaterMark: 200,
});
readStream.on("data", (chunk) => {
  console.log("========================");
  console.log(chunk);
  console.log("========================");
});*/
//============================================
//Question 19
//Use readable and writable streams to copy content from one file to another
/*const fs=require("node:fs")
const path = require("node:path")
const readStream=fs.createReadStream(path.resolve("./source.txt"))
const writeStream=fs.createWriteStream(path.resolve("./dest.txt"))
readStream.on("data",(chunk)=>{
writeStream.write(chunk)
})*/
//=============================================
//Question 20
// Create a pipeline that reads a file, compresses it, and writes it to another file
/*const fs = require("node:fs");
const path = require("node:path");
const {createGzip}=require("node:zlib")
const zib=createGzip()
const readStream = fs.createReadStream(path.resolve("./data.txt"));
const writeStream=fs.createWriteStream(path.resolve("./data.txt.gz"))
readStream.pipe(zib).pipe(writeStream)*/
//===========================================================================
// part 2
//APIS
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
let port = 3000;
const httpServer = http.createServer((req, res) => {
  const { url, method } = req;
  //1)add user
  if (url == "/user" && method == "POST") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      data = JSON.parse(data);
      const { name, age, email } = data;
      const users = fs.readFile(
        path.resolve("./users.json"),
        "utf-8",
        (error, data) => {
          if (error) {
            res.writeHead(500, { "content-type": "application/json" });
            res.write(JSON.stringify({ message: "fail" }));
            res.end();
          } else {
            data = JSON.parse(data);
            const match = data.find((ele) => ele.email == email);
            if (match) {
              res.writeHead(409, { "content-type": "application/json" });
              res.write(JSON.stringify({ message: "Email already exists" }));
              res.end();
            } else {
              data.push({ id: Date.now(), name, age, email });
              fs.writeFile(
                path.resolve("./users.json"),
                JSON.stringify(data),
                (error) => {
                  if (error) {
                    res.writeHead(500, { "content-type": "application/json" });
                    res.write(JSON.stringify({ message: "fail exist" }));
                    res.end();
                  } else {
                    res.writeHead(200, { "content-type": "application/json" });
                    res.write(
                      JSON.stringify({ message: "User added successfully" }),
                    );
                    res.end();
                  }
                },
              );
            }
          }
        },
      );
    });
  }
  //2) update user
  if (url.startsWith("/user/") && method == "PATCH") {
    const id = Number(url.split("/")[2]);
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      data = JSON.parse(data);
      const { name, age, email } = data;
      fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
        if (error) {
          res.writeHead(500, { "content-type": "application/json" });
          res.write(JSON.stringify({ message: "fail" }));
          res.end();
        } else {
          data = JSON.parse(data);
          const match = data.find((ele) => ele.id == id);
          if (match) {
            let updated = "";
            if (name !== undefined) {
              match.name = name;
              updated = "name";
            } else if (age !== undefined) {
              match.age = age;
              updated = "age";
            } else if (email !== undefined) {
              match.email = email;
              updated = "email";
            }
            fs.writeFile(
              path.resolve("./users.json"),
              JSON.stringify(data),
              (error) => {
                if (error) {
                  res.writeHead(500, { "Content-Type": "application/json" });
                  return res.end(JSON.stringify({ message: "Update failed" }));
                }

                res.writeHead(200, { "Content-Type": "application/json" });

                res.end(
                  JSON.stringify({
                    message: `User ${updated} updated successfully`,
                  }),
                );
              },
            );
          } else {
            res.writeHead(404, { "content-type": "application/json" });
            res.write(JSON.stringify({ message: "user id not found" }));
            res.end();
          }
        }
      });
    });
  }
  //3) delete user
  if (url.startsWith("/user/") && method == "DELETE") {
    const id = Number(url.split("/")[2]);
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
        if (error) {
          res.writeHead(500, { "content-type": "application/json" });
          res.write(JSON.stringify({ message: "fail" }));
          res.end();
        } else {
          data = JSON.parse(data);
          const index = data.findIndex((user) => user.id == id);
          if (index == -1) {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ message: "User ID not found" }));
          }
          data.splice(index, 1);
          fs.writeFile(
            path.resolve("./users.json"),
            JSON.stringify(data),
            (err) => {
              if (err) {
                res.writeHead(500, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ message: "Delete failed" }));
              }
              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(
                JSON.stringify({
                  message: "User deleted successfully",
                }),
              );
            },
          );
        }
      });
    });
  }
  //4) get all users
  if (url == "/user" && method == "GET") {
    const users = fs.readFile(
      path.resolve("./users.json"),
      "utf-8",
      (error, data) => {
        if (error) {
          res.writeHead(500, { "content-type": "application/json" });
          res.write(JSON.stringify({ message: "fail" }));
          res.end();
        } else {
          res.writeHead(200, { "content-type": "application/json" });
          res.write(
            JSON.stringify({ message: "done", data: JSON.parse(data) }),
          );
          res.end();
        }
      },
    );
  }
  //5) get one user
  if (url.startsWith("/user") && method == "GET") {
    const id = Number(url.split("/")[2]);
    const users = fs.readFile(
      path.resolve("./users.json"),
      "utf-8",
      (error, data) => {
        if (error) {
          res.writeHead(500, { "content-type": "application/json" });
          res.write(JSON.stringify({ message: "fail" }));
          res.end();
        } else {
          const users = JSON.parse(data);
          const user = users.find((ele) => ele.id == id);
          if (!user) {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "User not found" }));
          }
          res.writeHead(200, { "content-type": "application/json" });
          res.write(JSON.stringify({ message: "done", data: user }));
          res.end();
        }
      },
    );
  }
});
httpServer.listen(port);
//=================================================
