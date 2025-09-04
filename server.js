const { error } = require("console");
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const path = require("path");
const Images = require("./models/Image.js");

const port = 3000;

mongoose
  .connect("mongodb://localhost:27017/Image_Uploader_db")
  .then(() => console.log("MongoDB connected successfully..!"))
  .catch((err) => console.log(err));

cloudinary.config({
  cloud_name: "dpfzctdjp",
  api_key: "388772443753434",
  api_secret: "mA20M0cZ_2xVD4bgP64iAo_qcHU",
});

// rendering ejs file
app.get("/", (req, res) => {
  res.render("index.ejs", { img: null });
});

const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});
const upload = multer({ storage: storage });

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const image = req.file.path;

    // upload to cloudinary
    const cloudinaryResponse = await cloudinary.uploader.upload(image, {
      folder: "Image_Uploader_Project",
    });

    // saving to database
    const db = await Images.create({
        file_name: image,
        public_id: cloudinaryResponse.public_id,
        img_url: cloudinaryResponse.secure_url
    })

    res.render('index.ejs', {img: cloudinaryResponse.secure_url})

    // res.json({ message: "file uploaded successfully", db});
  } catch (err) {
    console.log(err);
    res.json({ error: "Internal server error" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
