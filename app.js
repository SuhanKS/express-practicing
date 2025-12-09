//import Express
const express = require("express");

// create an express application
const app = express();
app.use(express.json());

//define port
const PORT = 3000;

app.get("/users/:id", (req, res) => {
  // We can access the ID using req.params.id
  console.log(req.params.id);
  res.send(`User ID is: ${req.params.id} and ${req.body.email}`);
});
// app.get("/shop", (req, res) => {
//   // req.query is an object containing the data after the ?
//   console.log(req.query);
//   res.send(`Ordering by: ${req.query.order}`);
// });

// app.get("/shop", (req, res) => {
//   // sending a JSON object
//   res.json({
//     message: "Shop Page",
//     filters: req.query,
//   });
// });

/*-----------------------------POST METHOD---------------------------------------------*/
// app.post("/login", (req, res) => {
//   console.log(req.body);
//   res.send("Login request received");
// });
// app.post("/login", (req, res) => {
// const user = req.body.username; // Grab the username to make it easier to read
// const pass = req.body.password;

//   if (user === "coder123" && pass === "supersecretpassword") {
//     res.send("Welcome!");
//   } else {
//     res.status(401).send("Invalid credentials");
//   }
// });
app.post("/login", (req, res) => {
  try {
    const user = req.body.username;
    const pass = req.body.password;

    if (user === "coder123" && pass === "supersecretpassword") {
      res.send("Welcome!");
    } else {
      res.status(401).send("Invalid credentials");
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});
/* ------------------------PUT method------------------------- */
app.put("/users/:id", (req, res) => {
  console.log(`ID=${req.params.id} and email=${req.body.email}`);

  // We always need to send a response, or the request hangs!
  res.send(`User ${req.params.id}  updated successfully! to${req.body.email} `);
});

/* ------------------------DELETE method------------------------- */

app.delete("/users/:id", (req, res) => {
  console.log(`ID=${req.params.id} is deleted`);

  // We always need to send a response, or the request hangs!

  res.send(`User ${req.params.id} deleted successfully!`);
});
//start the server
app.listen(PORT, () => {
  console.log(`server is running of http://localhost:${PORT}`);
});
