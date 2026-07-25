const http = require('http');
const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, 'users.json');

function readUsersFromFile() {
  if (!fs.existsSync(usersFilePath)) {
    fs.writeFileSync(usersFilePath, JSON.stringify([]));
    return [];
  }
  const fileData = fs.readFileSync(usersFilePath, 'utf8');
  return JSON.parse(fileData || '[]');
}

function writeUsersToFile(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

const server = http.createServer((req, res) => {
  const { method } = req;
  const cleanUrl = req.url.trim();
  res.setHeader('Content-Type', 'application/json');

  let body = '';
  req.on('data', chunk => {
    body += chunk.toString();
  });

  req.on('end', () => {
    let parsedBody = {};
    if (body) {
      try {
        parsedBody = JSON.parse(body);
      } catch (err) {
        res.writeHead(400);
        return res.end(JSON.stringify({ message: "Invalid JSON body" }));
      }
    }

    const users = readUsersFromFile();

    // 1) Create an API that adds a new user to your users stored in a JSON file
    if (method === 'POST' && (cleanUrl === '/user' || cleanUrl === '/user/')) {
      const { name, age, email } = parsedBody;

      const emailExists = users.some(u => u.email === email);
      if (emailExists) {
        res.writeHead(400);
        return res.end(JSON.stringify({ message: "Email already exists." }));
      }

      const newUser = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        name,
        age,
        email
      };

      users.push(newUser);
      writeUsersToFile(users);

      res.writeHead(201);
      return res.end(JSON.stringify({ message: "User added successfully." }));
    }

    // 2) Create an API that updates an existing user's name, age, or email by their ID
    if (method === 'PATCH' && cleanUrl.startsWith('/user/')) {
      const id = parseInt(cleanUrl.split('/')[2]);
      const userIndex = users.findIndex(u => u.id === id);

      if (userIndex === -1) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: "User ID not found." }));
      }

      let updatedField = "User";

      if (parsedBody.age !== undefined) {
        users[userIndex].age = parsedBody.age;
        updatedField = "User age";
      }
      if (parsedBody.name !== undefined) {
        users[userIndex].name = parsedBody.name;
        updatedField = "User name";
      }
      if (parsedBody.email !== undefined) {
        const emailExists = users.some((u, index) => u.email === parsedBody.email && index !== userIndex);
        if (emailExists) {
          res.writeHead(400);
          return res.end(JSON.stringify({ message: "Email already exists." }));
        }
        users[userIndex].email = parsedBody.email;
        updatedField = "User email";
      }

      writeUsersToFile(users);

      res.writeHead(200);
      return res.end(JSON.stringify({ message: `${updatedField} updated successfully.` }));
    }

    // 3) Create an API that deletes a User by ID
    if (method === 'DELETE' && cleanUrl.startsWith('/user/')) {
      const id = parseInt(cleanUrl.split('/')[2]);
      const userIndex = users.findIndex(u => u.id === id);

      if (userIndex === -1) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: "User ID not found." }));
      }

      users.splice(userIndex, 1);
      writeUsersToFile(users);

      res.writeHead(200);
      return res.end(JSON.stringify({ message: "User deleted successfully." }));
    }

    // 4) Create an API that gets all users from the JSON file
    if (method === 'GET' && (cleanUrl === '/user' || cleanUrl === '/user/' || cleanUrl === '/users')) {
      res.writeHead(200);
      return res.end(JSON.stringify(users));
    }

    // 5) Create an API that gets User by ID
    if (method === 'GET' && cleanUrl.startsWith('/user/')) {
      const id = parseInt(cleanUrl.split('/')[2]);
      const user = users.find(u => u.id === id);

      if (!user) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: "User not found." }));
      }

      res.writeHead(200);
      return res.end(JSON.stringify(user));
    }

    res.writeHead(404);
    res.end(JSON.stringify({ message: "Route not found" }));
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
