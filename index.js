import http from 'http';
import fs from 'fs';
const hostname = '127.0.0.1';
const port = 5000;
const path = './data.json';
const server = http.createServer((req, res) => {
  if (req.url === '/getdata' && req.method === 'GET') {
    fs.readFile(path, 'utf8', (err, data) => {
      if (err) {
        res.end('Error reading data file');
        return;
      }
      res.end(data);
    });
    return;
  }
  const [,route,useremail]=req.url.split("/")
  if (req.url === '/setdata' && req.method === 'POST') {
    const data = fs.readFileSync(path, 'utf8');
    let students = JSON.parse(data);
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      let {id,name,age,email}= JSON.parse(body);
      id = students.length + 1;
      students.push({id,name,age,email});
      fs.writeFileSync(path, JSON.stringify(students));
      res.end('Data saved successfully');
    });
    return;
  }
  if (req.url === '/delet' && req.method === 'DELETE') {
    const data = fs.readFileSync(path, 'utf8');
    let students = JSON.parse(data);
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const targetStudent = JSON.parse(body);
      students = students.filter((student) => student.id !== targetStudent.id);
      fs.writeFileSync(path, JSON.stringify(students));
      res.end('Data deleted successfully');
    });
    return;
  }

  if (route === "update"&&useremail && req.method === 'PUT') {
    const data = fs.readFileSync(path, 'utf8');
    let students = JSON.parse(data);
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const {name,age,email} = JSON.parse(body);
      students = students.map((std) => {
        if (std.email === useremail) {
          return {
            id:std.id,
            name:name||std.name,
            age:age ||std.age,
            email:email||std.email
          };
        }
        return std;
      });
      fs.writeFileSync(path, JSON.stringify(students));
      res.end('Data updated successfully');
    });
    return;
  }
  res.end('page not found');
});
server.listen(port, hostname, () => {
  console.log(`server is running on http://${hostname}:${port}`);
});