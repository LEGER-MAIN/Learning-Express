const express = require('express')
const app = express()

// This is used for stablishing the static files folder
app.use(express.static('public'))

// The extended option allows to choose between parsing the URL-encoded data with the querystring library (when false) or the qs library (when true).
app.use(express.urlencoded({ extended: true}))

// Is the same but this one is usa for json data fetching
app.use(express.json())
// This is the view engine, needed to render files
app.set('view engine', 'ejs')

// This is a route, needed to create the url
// app.get('/', logger,(req, res) => {
//   console.log("here")
//   res.render('index', { amount: 1000})
// })

// exported route from users, and is used for having a clean and organized code, cause in a real proyect you wold use thousands of urls
const userRouter = require('./routes/users')

// Using the exported route
app.use('/users', userRouter)

function logger(req, res, next) {
  console.log(req.originalUrl)
  next()
}

// We are listening on localhost/3000
app.listen(3000)
