//import and setting up middleware 
var express = require('express'); //call express 
var app = express(); //define our app using express 
 
// Middleware 
app.use(express.urlencoded({extended:true})); 
app.use(express.json()); 
 
var port = process.env.PORT || 8080 //set our port 
 
//Setting route and path 
 
// Routing 
var router  = express.Router() 

// GET /api : test route to check the API works
router.get('/', (req,res)=>{ 
 res.json({message:'Hula! my API works!!!'}) 
})

// Exercise 1a: GET /api/hello : returns "Hello World!"
router.get('/hello', (req,res)=>{ 
 res.json({message:'Hello World!'}) 
})

// Exercise 1b: GET /api/goodbye/:name : returns "Goodbye <name>"
// ':name' is a route parameter, e.g. /api/goodbye/meera gives name = "meera"
router.get('/goodbye/:name', (req, res) => {
  res.json({ message: 'Goodbye ' + req.params.name }) // read name from the URL with req.params
})

// Exercise 1c: POST /api/sum : adds num1 and num2 sent in the request body
// POST is used because the data is sent in the body, not in the URL
router.post('/sum', (req, res) => {
  var num1 = Number(req.body.num1) // read num1 from the body and convert it to a number
  var num2 = Number(req.body.num2) // read num2 from the body and convert it to a number
  res.json({ message: 'The sum is ' + (num1 + num2) }) // send back the total as JSON, e.g. {"message": "The sum is 12"}
})

// all routes above start with /api
app.use('/api',router);

app.listen(port); // create a server that browsers can connect to 
console.log("Magic happened at port "+port); 