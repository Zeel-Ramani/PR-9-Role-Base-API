const mongoose = require("mongoose")

const dbConnect = () => {
  mongoose.connect("mongodb+srv://ZeelRamani:zeel1234@zeelramani.2xisn6j.mongodb.net/ecommerce")
    .then(() => console.log("Database Connect"))
    .catch((err) => console.log(err));
}

module.exports = dbConnect();