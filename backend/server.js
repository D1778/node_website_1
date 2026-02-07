const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");
const employees = require("./data.js");

// Get the frontend directory
const frontendDir = path.join(__dirname, "../frontend");

// Helper function to get MIME type
function getMimeType(filePath) {
  if (filePath.endsWith(".html")) return "text/html";
  if (filePath.endsWith(".js")) return "text/javascript";
  if (filePath.endsWith(".css")) return "text/css";
  if (filePath.endsWith(".json")) return "application/json";
  if (filePath.endsWith(".avif")) return "image/avif";
  if (filePath.endsWith(".png")) return "image/png";
  if (filePath.endsWith(".jpg") || filePath.endsWith(".jpeg")) return "image/jpeg";
  if (filePath.endsWith(".gif")) return "image/gif";
  return "text/plain";
}

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const cleanPath = pathname.replace(/\/$/, "") || "/"; // Remove trailing slash
  const query = parsedUrl.query;

  // Handle API routes
  if (cleanPath === "/api") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ message: "Employee API is working" }));
  } 
  else if (cleanPath === "/api/employees") {
    res.setHeader("Content-Type", "application/json");
    let filteredData = employees;

    if (query.name) {
      filteredData = filteredData.filter(emp =>
        emp.name.toLowerCase().includes(query.name.toLowerCase())
      );
    }
    if (query.role) {
      filteredData = filteredData.filter(emp =>
        emp.role.toLowerCase().includes(query.role.toLowerCase())
      );
    }
    if (query.salary) {
      filteredData = filteredData.filter(emp => emp.salary == query.salary);
    }

    res.end(JSON.stringify(filteredData));
  }
  // Handle static files
  else {
    let filePath = pathname === "/" ? "/index.html" : pathname;
    filePath = path.join(frontendDir, filePath);

    // Read the file
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.statusCode = 404;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Not Found" }));
      } else {
        res.statusCode = 200;
        res.setHeader("Content-Type", getMimeType(filePath));
        res.end(data);
      }
    });
  }
});

// ✅ IMPORTANT FIX FOR RENDER
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});