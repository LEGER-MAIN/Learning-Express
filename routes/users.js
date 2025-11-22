const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  console.log(req.query.name)
  res.send('User List')
})

router.get('/new', (req, res) => {
  res.render('users/new', { firstName: 'Test'})
})

router.post('/', (req, res) => {
  const isValid = false
  if (isValid) {
    users.push({ firstName: req.body.firstName})
    res.redirect(`/users/${users.length - 1}`)
  } else {
    console.log('Error')
    res.render('users/new', { firstName: req.body.firstName })
  }
  console.log(req.body.firstName)
  res.send('Hi')
})

// Routes Nested
router
  .route("/:id")
  .get((req, res) => {
    req.params.id;
    res.send(`User With ID ${req.params.id} his name is ${req.query.name}`)
  })
  .put((req, res) => {
    req.params.id;
    res.send(`Update User With ID ${req.params.id}`);
  })
  .delete((req, res) => {
    req.params.id;
    res.send(`Delete User With ID ${req.params.id}`);
  });

// Individuals Routes
router.get('/:id', (req, res) => {
  res.send(`User With ID ${req.params.id}`)
})

router.put('/:id', (req, res) => {
  req.params.id
  res.send(`Update User With ID ${req.params.id}`)
})

router.delete('/:id', (req, res) => {
  req.params.id
  res.send(`Delete User With ID ${req.params.id}`)
})

// (param) is a middleware funtion, A middleware is a function that runs between the request and the response. It intercepts the request so you can do something specific (like validations, authentication, logging, etc.) before it reaches the final route.

const users = [{ name: 'Kyle'}, { name: 'Sally'}]
router.param('id', (req, res, next, id) => {
  req.user = users[id]
  next()
})


module.exports = router
