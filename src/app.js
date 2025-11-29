const express = require('express')

const app = express()

const port = 3000

app.use('/', (req, res) => {
  res.send('Hello World from the HOMEPage!')
})

app.use('/test', (req, res) => {
  res.send('ON testing! page!')
})

app.use('/hello', (req, res) => {
  res.send('Hello Hello Hello!')
})


// app.use('/user', (req, res) => {
//   res.send('USE USE USE, NOT HTTP methods... !')
// })

app.get('/user', (req, res) => {
  res.send('All the details of the USERs!')
})

app.post('/user', (req, res) => {
  // USER data is stored SUCCESSFully in DB 
  res.send('USER data is stored SUCCESSFully in DB')
})

app.delete('/user', (req, res) => {
  // USER data is DELETED SUCCESSFully FROM DB 
  res.send('USER data is DELETED SUCCESSFully FROM DB')
})

app.patch('/user', (req, res) => {
  // USER name is Changed SUCCESSFully in DB 
  res.send('USER name is Changed SUCCESSFully in DB')
})

app.put('/user', (req, res) => {
  // USER is REPLACED SUCCESSFully in DB 
  res.send('USER is REPLACED SUCCESSFully in DB')
})






app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})