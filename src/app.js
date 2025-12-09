const express = require('express')

const app = express()

const port = 5000

app.use("/", (err, req, res, next)=>{

  if(err){
    res.status(500).send("Something went wrong, FROM TOP Code!!");
  }

});

app.get("/getUserData", (req, res, next)=>{
//  try{
      throw new Error("Self Created ERROR");
      res.send("Self Created ERROR msg, sent to the POSTMAN");
//  } catch(err){
//    res.status(500).send("Something went wrong, FROM TRY-CATCH!!");
//  }
});

app.use("/", (err, req, res, next)=>{

  if(err){
    res.status(500).send("Something went wrong, FROM BOTTOM Code!!");
  }

});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})