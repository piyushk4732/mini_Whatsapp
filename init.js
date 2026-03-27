const mongoose=require("mongoose");
const Chat=require("./models/chat.js",)
main()
    .then(()=>{
        console.log("connection succesful");
    })
.catch((err) => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

  await Chat.deleteMany({});   // 🧹 clear old data

  await Chat.insertMany([
    {
      from: "neha",
      to: "priya",
      msg: "send me your exam sheet",
      created_at: new Date(),
    },
    {
      from: "rohit",
      to: "mohit",
      msg: "teach me js callbacks",
      created_at: new Date(),
    }
  ]);
}
