const {adminAuth,userAuth} = require("./middlewares/auth.js");

const express = require('express')

const app = express()

const port = 5000

app.use("/admin", adminAuth);

app.post("/user/login", (req, res, next)=>{
  res.send("Login successfully....!");
});

app.use("/user", userAuth, (req, res, next)=>{
  res.send("All the USERs are Filtered !!");
});

app.get("/admin/getAllData", (req, res, next)=>{
  res.send("All data sent to ADMIN");
});

app.get("/admin/deleteUser", (req, res, next)=>{
  res.send("---- user is DELETED by ADMIN");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})