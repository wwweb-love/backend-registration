const chalk = require('chalk')
const Note = require("./models/Note")

async function addNote(title) {
    console.log('add')
    await Note.create({ title })

    console.log(chalk.bgGreen("Note was added!"))
}

async function getNotes() {
    const notes = await Note.find()
    return notes
}

async function removeNote(id) {
    await Note.deleteOne({ _id: id})
    console.log(chalk.red(`Note with="${id}" has been removed.`))
}

module.exports = {
    addNote,
    getNotes,
    removeNote
}