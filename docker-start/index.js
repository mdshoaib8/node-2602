const express = require('express');
const app = express()
const port = 3000

app.get('/health', (req, res) => {
    res.send('API is working...')
})

app.listen(port, () => {
    console.log(`Server Connected: http://localhost:${port}`)
})