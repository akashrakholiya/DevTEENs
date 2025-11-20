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

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
