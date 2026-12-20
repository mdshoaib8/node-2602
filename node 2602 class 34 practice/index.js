const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const cloudinary = require('cloudinary').v2

const app = express()

// commit message: configure cloudinary
cloudinary.config({
    cloud_name: 'k14xwnkr',
    api_key: '417734518652621',
    api_secret: 'WW4VMxJ753Jc4nM6OpCIfgRWF-4' // Click 'View API Keys' above to copy your API secret
});

// commit message: create uploads directory if it doesn't exist
const uploadDir = './uploads'
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir)
}

// commit message: configure multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir)
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
    }
})

// commit message: configure multer file filter
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true)
    } else {
        cb(new Error('Only image files are allowed!'), false)
    }
}

// commit message: configure multer upload
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5 MB limit
})

// commit message: create upload endpoint
app.use('/uploads', express.static('uploads')) // serve static files from the uploads directory
app.post('/upload-single', upload.single('image'), async(req, res) => {

    // console.log(req.file)

    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' })
    }
    // commit message: upload the file to cloudinary
    const uploadResult = await cloudinary.uploader
        .upload(
            req.file.path, {
            public_id: 'shoes',
        }
        )
        .catch((error) => {
            console.log(error);
        });

    console.log(uploadResult);
    res.status(200).json({ message: 'File uploaded successfully', file: req.file })
})

// commit message: create error handling middleware
app.use((err, req, res, next) => {
    res.status(400).json({ error: err.message })
})

// commit message: start the server
app.listen(3000, () => {
    console.log('Server Running: http://localhost:3000')
})