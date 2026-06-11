
// 1. Import the express library
const express = require('express');

// 2. Initialize the express application
const app = express();

// 3. Define the port number
const port = 3000;

// 4. Create a GET route for the root path
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// 5. Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});