
console.log("Ghairat aor main");
require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/about', (req, res) => {
  res.send('Tahir Baloch')
})
app.get('/contact', (req, res) => {
  res.send('Tahir Nazeer Baloch')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
