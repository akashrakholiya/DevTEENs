const express = require('express')

const app = express()

const port = 5000

app.use("/user", (req, res, next)=> {
  // res.send("Hello USER 1....");
  console.log("Handler 1");
  next();
},
(req, res, next)=> {
  // res.send("Hello USER 2....");
  console.log("Handler 2");
  next();
},
[(req, res, next)=> {
  console.log("Handler 3");
  // res.send("Hello USER 3....");
  next();
}],
(req, res, next)=> {
  // res.send("Hello USER 4....");
  console.log("Handler 4");
  next();
},
(req, res, next)=> {
  res.send("Hello USER 5....");
  console.log("Handler 5");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})