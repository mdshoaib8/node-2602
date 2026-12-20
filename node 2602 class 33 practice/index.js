const express = require('express');
const app = express()
const port = 3000

const multer = require('multer')
const crypto = require('crypto')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads')
    },
    filename: function (req, file, cb) {

        const extname = file.originalname.split(file.originalname.length - 1).pop()
        console.log('File extension: ', extname);

        crypto.randomBytes(16, function (err, raw) {
            if (err) return cb(err)
            cb(null, file.fieldname + '-' + raw.toString('hex') + '.' + extname)
        })

        console.log(file)
    }
})

const upload = multer({ storage: storage })

app.get('/', (req, res) => {
    res.send('Hello World!')
})
// ************************************************** //



// Upload single file

app.post('/upload', upload.single('image'), (req, res) => {
    res.send('File uploaded successfully!')
})


// Upload multiple files
/* 
app.post('/upload', upload.array('image', 3), (req, res) => {
    res.send('File uploaded successfully!')
})
 */

// Upload multiple files with different field names
/* 
app.post('/upload', upload.fields([
    { name: 'image', maxCount: 3 },
    { name: 'document', maxCount: 2 }
]), (req, res) => {
    res.send('File uploaded successfully!')
})
 */






// ************************************************** //
app.listen(port, () => {
    console.log(`Server Running: http://localhost:${port}`)
})