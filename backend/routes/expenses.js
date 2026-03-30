const express = require("express");
const router = express.Router();

let expenses = [];

/* GET expenses */
router.get("/", (req,res)=>{
res.json(expenses);
});

/* ADD expense */
router.post("/", (req,res)=>{
const expense = req.body;
expenses.push(expense);
res.json(expense);
});

/* DELETE expense */
router.delete("/:id",(req,res)=>{
expenses = expenses.filter((_,i)=>i != req.params.id);
res.json({message:"deleted"});
});

module.exports = router;