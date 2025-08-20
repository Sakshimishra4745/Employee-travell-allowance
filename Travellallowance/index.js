const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const userRoutes = require("./routes/userRoutes")
const allowanceRoutes = require("./routes/allowanceRoutes")

const app = express()


app.use(cors())
app.use(express.json())


app.use("/api/users", userRoutes)
app.use("/api/allowance", allowanceRoutes)


mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/travel_allowance_db")
  .then(() => {
    console.log(" Connected to MongoDB")
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error)
  })


app.get("/", (req, res) => {
  res.json({
    message: "Employee Travel Allowance System API",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      allowance: "/api/allowance",
    },
  })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
