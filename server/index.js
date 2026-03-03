const express = require('express')
const app = express()
const port = 8000

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.static('public'))

// =========================
// REST BASIC
// =========================

// แสดงเวลาปัจจุบัน
app.get('/api/server-time', (request, response) => {
    let now = new Date()

    response.json({
        hour: now.getHours(),
        minute: now.getMinutes(),
        second: now.getSeconds()
    })
})

// สุ่มผลฟุตบอล
function rd(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1))
}

app.get('/api/football-result', (request, response) => {
    let table = `
        <table border="1" style="margin: 7px auto">
        <tr><td>ManU</td><td>${rd(0,5)}-${rd(0,5)}</td><td>Liverpool</td></tr>
        <tr><td>Chelsea</td><td>${rd(0,5)}-${rd(0,5)}</td><td>ManCity</td></tr>
        <tr><td>Arsenal</td><td>${rd(0,5)}-${rd(0,5)}</td><td>Spurs</td></tr>
        </table>
    `
    response.send(table)
})


// =========================
// FORM GET
// =========================

app.get('/api/form-get', (request, response) => {

    let t = request.query.target || ''
    let k = request.query.kw || ''
    let n = Math.floor(Math.random() * 1000)

    response.json({
        target: t,
        kw: k,
        results: n
    })
})


// =========================
// FORM POST
// =========================

app.post('/api/form-post', (request, response) => {
    let name = request.body.name || ''
    let email = request.body.email || ''
    let msg = request.body.message || ''

    let text = `
    <table border="1">
        <caption>ข้อมูลที่ส่งขึ้นไป</caption>
        <tr><td>ชื่อ:</td><td>${name}</td></tr>
        <tr><td>อีเมล:</td><td>${email}</td></tr>
        <tr><td>ข้อความ:</td><td>${msg}</td></tr>
    </table>
    `

    response.send(text)
})


// =========================

app.listen(port, () => {
    console.log('Server listening on port ' + port)
})