const fs = require("fs")

const files = fs.readFileSync('./abcd').toString().split('\n')

files.forEach((file) => {
    const [key, val] = file.split('=')
    process.env[key] = val
})

setInterval(() => {
    const a = process.env
    console.log('process running')
}, 10000)