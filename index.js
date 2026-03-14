const express = require("express")
const chalk = require("chalk")
const path = require("path")
const mongoose = require("mongoose")
const { addNote, getNotes, removeNote } = require("./notes.controller")
const { addUser, loginUser } = require("./users.controller")
const cookieParser = require("cookie-parser")
const port = 3000
const app = express()


app.set("view engine", "ejs")
app.set("views", "pages")

app.use(express.static(path.resolve(__dirname, "public")))
app.use(express.json())
app.use(express.urlencoded({
    extended: true
}))
app.use(cookieParser())

app.get("/", async (req, res) => {
    res.render("index", {
        title: "Express App",
        notes: await getNotes(),
        created: false,
        error: false
    })
})

app.get("/register", async (req, res) => {
    res.render("register", {
        title: "Express App",
        error: undefined
    })
})

app.get("/login", async (req, res) => {
    res.render("login", {
        title: "Express App",
        error: undefined
    })
})

app.post("/", async (req, res) => {
    try {
        await addNote(req.body.title)
        res.render("index", {
            title: "Express App",
            notes: await getNotes(),
            created: true,
            error: false
        })
    } catch (e) {
        console.error("Creation error", e)
        res.render("index", {
            title: "Express App"
        })
    }
})

app.post("/register", async (req, res) => {
    try {
        await addUser(req.body.email, req.body.password)
        res.redirect("/login")
    } catch (e) {
        if (e.code == 11000) {
            res.render("register", {
                title: "Express App",
                error: "Email is already"
            })
            return
        }
        res.render("register", {
            title: "Express App",
            error: e.message
        })
    }

})

app.post("/login", async (req, res) => {
    try {
        const token = await loginUser(req.body.email, req.body.password)
        res.cookie("token", token)
        res.redirect("/")
    } catch (e) {
        res.render("login", {
            title: "Express App",
            error: e.message  
        })
    }
})



mongoose.connect("mongodb://user:mongopass@localhost:27017/").then(async () => {

    console.log(chalk.bgGreen("DB connected!!"))

    app.listen(port, () => {
        console.log(chalk.bgGreen("Server started!!!"))
    })
})