const mongoose = require('mongoose')

const imageSchema = new mongoose.Schema({
    file_name: {
        type: String
    },
    public_id: {
        type: String
    },
    img_url: {
        type: String
    }
})

const Images = mongoose.model('Uploaded Images', imageSchema)

module.exports = Images