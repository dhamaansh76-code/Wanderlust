
const cloudinary = require("cloudinary").v2;
const multerStorage = require("multer-storage-cloudinary");
const CloudinaryStorage = multerStorage.CloudinaryStorage || multerStorage.default || multerStorage;

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

// multer-storage-cloudinary v2.2.1 expects this.cloudinary.v2.uploader to exist
// We map .v2 back to cloudinary so both v2 and v4 access patterns work
cloudinary.v2 = cloudinary;

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "wanderlust_DEV",
        allowed_formats: ["png", "jpg", "jpeg", "avif"],
    },
});

// Ensure returned file object has .path and .filename standard properties
if (storage && typeof storage._handleFile === "function") {
    const originalHandleFile = storage._handleFile;
    storage._handleFile = function (req, file, cb) {
        originalHandleFile.call(this, req, file, function (err, info) {
            if (!err && info) {
                info.path = info.path || info.secure_url || info.url;
                info.filename = info.filename || info.public_id;
            }
            cb(err, info);
        });
    };
}

module.exports = { cloudinary, storage };


