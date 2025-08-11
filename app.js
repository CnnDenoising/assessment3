// const express=require("express");
// const app=express();
// const path=require('path');
// const methodOverride=require("method-override");
// const connectDB=require('./connection')
// const employeeRoutes=require('./routes/employeeRoutes')
// require('dotenv').config()
// connectDB();
// app.use(express.urlencoded({extended:true}));
// app.use(express.json());
// app.use(methodOverride('_method'));
// app.set('view engine','ejs')
// app.set('views',path.join(__dirname,'views'))
// app.use(express.static(path.join(__dirname,'public')));
// const employeeModel=require('./Models/employeeModels')
// app.use('/basic',employeeRoutes)
// const PORT=process.env.port;
// app.listen(PORT,()=>
//     console.log(`server is running at ${PORT}`)
// );

// const express=require("express");
// const app=express();
// require('dotenv').config();
// const port=process.env.port
// app.set('view engine','ejs')
// const path=require('path');
// app.set('views',path.join(__dirname,'views'))
// // app.use(express.urlencoded({extended:true}));
// app.use(express.static('public'));

// const methodOverride=require("method-override");
// app.use(methodOverride('_method'));

// const connectDB=require('./connection');
// const basicroutes=require('./routes/employeeRoutes')
// connectDB()
// app.use(express.json());
// app.use(express.urlencoded({extended:true}));


// // app.use(express.static(path.join(__dirname,'public')));


// const navbar=[{link:'/basic',name:"Home"},
//     {link:'/basic/form',name:'Add Employee'}
// ]
// // const basicroutes=require('./routes/employeeRoutes')(navbar);
// app.use('/basic',basicroutes(navbar))
// app.listen(port,()=>
//     console.log(`server is running at ${port}`)

// );




const express = require("express");
const app = express();
require('dotenv').config();
const port = process.env.port || 5000;

const path = require('path');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const methodOverride = require("method-override");
app.use(methodOverride('_method'));

const connectDB = require('./connection');
connectDB();

const navbar = [
    { link: '/basic', name: "Home" },
    { link: '/basic/form', name: "Add Employee" }
];

const basicroutes = require('./routes/employeeRoutes');
app.use('/basic', basicroutes(navbar));

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});



// const express = require('express')
// const app = express()
// require('dotenv').config()
// const PORT = process.env.PORT

// app.set('view engine', 'ejs')
// const path = require('path');
// app.set('views', path.join(__dirname, 'views'))
// app.use(express.static("public"))

// const methodOverride = require('method-override');
// app.use(methodOverride('_method'));

// const connectDB = require('./connection')
// const basicroutes = require('./routes/basicRoute')

// connectDB()
// app.use(express.json())
// app.use(express.urlencoded({ extended: true }))

// const nav = [
//     { link: '/basic', name: 'HOME' },
//     { link: '/basic/form', name: 'Add Student' }
// ];

// app.use('/basic', basicroutes(nav));
// app.listen(PORT, () => {
//     console.log(`server is running on port ${PORT}`)
// })
