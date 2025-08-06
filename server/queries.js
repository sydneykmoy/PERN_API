// Connect to Postgres using the node-postgres package
const POOL = require('pg').Pool

const pool = new POOL({
    user: 'me',
    host: 'localhost',
    database: 'favlinks',
    password: 'password',
    port: 5432
})

const createLink = (request, response) => {
    const name = request.body.name
    const URL = request.body.URL
    pool.query('INSERT INTO links (name, URL) VALUES ($1, $2)', [name, URL], (error, results) => {
        if (error) {
            throw error
        }
        response.status(201).send(`Link added with ID: ${results.insertID}`)
    })
}

const getLinks = (req, res) => {
    pool.query('SELECT * FROM links ORDER BY id ASC', (error, results) => {
        if (error) {
            throw error
        }
        res.status(200).json(results.rows)
    })
}

module.exports = {
    getLinks,
    createLink,
}