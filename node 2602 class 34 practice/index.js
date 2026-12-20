const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const cloudinary = require('cloudinary').v2
const run = require('./config/db')
const { default: mongoose } = require('mongoose')

// commit message: configure express app
const app = express()

// commit message: configure DNS servers
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

// commit message: run the MongoDB connection
run()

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

// commit message: create mongoose model
const imageModel = mongoose.model('ImageModel', { image: String, public_id: String, local_filename: String })

// commit message: create upload endpoint
app.use('/uploads', express.static('uploads')) // serve static files from the uploads directory
app.post('/upload-single', upload.single('image'), async (req, res) => {
    // console.log(req.file)
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' })
    }
    // commit message: upload the file to cloudinary
    const uploadResult = await cloudinary.uploader
        .upload(
            req.file.path
        )
        .catch((error) => {
            console.log(error);
        });

    // commit message: save the uploaded file URL to MongoDB
    await imageModel.create({
        image: uploadResult.url,
        public_id: uploadResult.public_id,
        local_filename: req.file.filename
    });

    // console.log(uploadResult);
    res.status(200).json({ message: 'File uploaded successfully', file: req.file })
})

// commit message: create delete endpoint
app.delete('/delete/:id', async (req, res) => {
    // commit message: delete the file from MongoDB
    const { id } = req.params
    const image = await imageModel.findOneAndDelete({ _id: id }, { new: true })
    if (!image) {
        return res.status(404).json({ error: 'Image not found' })
    }

    // commit message: delete the file from cloudinary
    const result = await cloudinary.uploader.destroy(image.public_id)

    // commit message: delete the file from local storage
    const localPath = path.join(uploadDir, path.basename(image.local_filename || ''))
    if (image.local_filename && fs.existsSync(localPath)) {
        fs.unlinkSync(localPath)
    }

    res.status(200).json({ message: 'File deleted successfully!', result })
})

// commit message: create error handling middleware
app.use((err, req, res, next) => {
    res.status(400).json({ error: err.message })
})

// commit message: start the server
app.listen(3000, () => {
    console.log('Server Running: http://localhost:3000')
})