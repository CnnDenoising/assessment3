// const express=require('express');
// const router=express.Router();
// const employeeModel=require('../Models/employeeModels')

//     router.get('/',async(req,res)=>{
//     const employees=await employeeModel.find()
//     res.render('/home',employees);


// })

// router.get('/form',(req,res)=>{
//     res.render('employee')
// });


// router.post('/insert',async(req,res)=>{

//     const newEmployee= new employeeModel(req.body);//create instance of the object blogmodel using new
//     await newEmployee.save();//save in mongodb atlas
//     res.json(newEmployee)//response of the saved blog
// })

// router.get('/:id/edit',async(req,res)=>{
//     const employee=await employeeModel.findById(req.params.id)
//     res.render('edit',{employee,index:req.params.id})
// })

// router.put('/:id',async(req,res)=>{
//     const updateEmployee=await employeeModel.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         {new:true}
//     );
//         res.json(updateEmployee);

//     });

//     router.delete('/:id',async(req,res)=>{
//         const deleteEmployee=await employeeModel.findByIdAndDelete(req.params.id)
//         res.json({message:'employee deleted successfully'})
//     })
    

// module.exports=router;
// const express=require('express')//Require express
// const router=express.Router();//require route instance
// const path=require("path")
// const empModel=require('../Models/employeeModels')
// router.use(express.json());
// router.use(express.urlencoded({extended:true}));

// module.exports=function(nav){
// router.get('/',async(req,res)=>{
//     const emps=await empModel.find();
//     res.render("home",{
//         title:'ejs',
//         data:emps,
//         nav

//     })
// })

// router.get('/form',(req,res)=>{
//     res.render("employee",{
//         title:'form',
//         nav
//     })
// })

// // router.post("/add",async(req,res)=>{
// //     const newEmp=new empModel.find();
// //     await newEmp.save();
// //     res.redirect('/basic');

// // })
// router.post("/add", async (req, res) => {
//     try {
//         const newEmp = new empModel(req.body);
//         await newEmp.save();
//         res.redirect('/basic');
//     } catch (err) {
//         res.status(500).send("Error creating employee: " + err.message);
//     }
// });


// router.get('/edit/:id',async(req,res)=>{
//     const employee=await empModel.findById(req.params.id);
//     res.render('edit',
//         {title :"Edit employee", 
//         data:employee,
//         id:employee._id,
//         nav})
// })

//  router.put('/update/:id',async(req,res)=>{
//     await empModel.findByIdAndUpdate(req.params.id,
//     req.body,
//     {new:true})

//     res.redirect('/basic');
//  })
//     router.delete('/delete/:id',async(req,res)=>{
//     await empModel.findByIdAndDelete(req.params.id)
//     res.redirect('/basic');
//  })


// return router
// };

const express = require('express');
const router = express.Router();
const empModel = require('../Models/employeeModels');

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

module.exports = function(nav) {

    router.get('/', async (req, res) => {
        const emps = await empModel.find();
        res.render("home", {
            title: 'Employee List',
            data: emps,
            nav
        });
    });

    router.get('/form', (req, res) => {
        res.render("form", {
            title: 'Add Employee',
            nav
        });
    });

router.post("/add", async (req, res) => {
    try {
        const newEmp = new empModel(req.body);
        await newEmp.save();                 
        res.redirect('/basic');                
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving employee");
    }
});

    router.get('/edit/:id', async (req, res) => {
        try {
            const employee = await empModel.findById(req.params.id);
            res.render('edit', {
                title: "Edit Employee",
                data: employee,
                id: employee._id,
                nav
            });
        } catch (err) {
            res.status(500).send("Error fetching employee: " + err.message);
        }
    });

    router.put('/update/:id', async (req, res) => {
        try {
            await empModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.redirect('/basic');
        } catch (err) {
            res.status(500).send("Error updating employee: " + err.message);
        }
    });

    router.delete('/delete/:id', async (req, res) => {
        try {
            await empModel.findByIdAndDelete(req.params.id);
            res.redirect('/basic');
        } catch (err) {
            res.status(500).send("Error deleting employee: " + err.message);
        }
    });

    return router;
};





// const express = require('express');
// const router = express.Router();
// const User = require('../models/mymodel');
// router.use(express.json());
// router.use(express.urlencoded({ extended: true }));

// // Show all employees
// module.exports = function (nav) {
//     router.get('/', async (req, res) => {
//         const emps = await User.find();
//         res.render("index", {
//             title: "Register your employee",
//             data: emps,
//             nav
//         });
//     });

//     // Show add form
//     router.get('/form', (req, res) => {
//         res.render("addstud", {
//             title: "form",
//             nav
//         });
//     });

//     // Add new employee
//     router.post('/add', async (req, res) => {
//         const newEMP = new User(req.body);
//         await newEMP.save();
//         res.redirect('/basic');
//     });

//     // Show edit form
//     router.get('/edit/:id', async (req, res) => {
//         const employee = await User.findById(req.params.id);
//         res.render('edit', {
//             title: "Edit employee",
//             data: employee,
//             id: employee._id,
//             nav
//         });
//     });

//     // Update employee
//     router.put('/update/:id', async (req, res) => {
//         await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         res.redirect('/basic');
//     });

//     // Delete employee
//     router.delete('/delete/:id', async (req, res) => {
//         await User.findByIdAndDelete(req.params.id);
//         res.redirect('/basic');
//     });
//     return router;
// };