const jwttoken = require('../utils/jwttoken');
const bcrypt = require('bcrypt');
const users = require('../models/Usermodel');
const emailvalidator = require("email-validator");
const passwordValidator = require('password-validator');
const schema = new passwordValidator();
schema
  .is().min(8)
  .is().max(12)

const usersingupheandler = () => {
    return async (req,res) => {
        
        try {
            
            const {firstname,lastname,email,password} = req.body;
            if(schema.validate(password) ){
                if(emailvalidator.validate(email)){
                    // Your call to model here
                    const vemail = await users.findOne({email});
                    
                    if(vemail){
                        res.send('some thing want wrong');
                    }
                    else{
            
                        bcrypt.genSalt(10, (err,salt) =>{
                            bcrypt.hash(password,salt, async (err,hash) => {
                                let user = await users.create({
                                    firstname,
                                lastname,
                                email,
                                password : hash
                            })
                        })
                            let token = jwttoken(email);
                            res.cookie("token",token);
                            res.status(200).send('successfullyy...');
                        })
                    }
                }else{
                    res.status(400).send('Invalid Email');  
                    
                }
            }
            else{
                res.send('password less then 6 and greter then 12');
                
            }
    
        } catch (error) {
             res.status(500).send('Server error');
        }
    }
    
}

const usersinginheandler = () => {
    return async (req,res) => {
    
    try {
        
        const {email,password} = req.body;
        if(schema.validate(password) ){
            if(emailvalidator.validate(email)){
                // Your call to model here
                const vemail = await users.findOne({email});
                
                if(!vemail){
                    res.send('some thing want wrong');
                }
                else{
                    bcrypt.compare(password, vemail.password, function(err, result){
                        if(result){
                            let token = jwttoken(email);
                            res.cookie("token",token);
                            res.status(200).send('successfully login...');
                        }
                        else{
                            res.status(500).send("somethin went wrong");
                
                        }
                    })
                }
            }else{
                res.status(400).send('Invalid Email');  
                
            }
        }
        else{
            res.send('password less then 6 and greter then 12');
            
        }

    } catch (error) {
         res.status(500).send('Server error');
    }
}
    
}


const userlogoutheandler = () => {
    return (req,res) => {
        try {
            
            res.cookie("token", "");
            res.status(200).send('logout successfully...');
        } catch (error) {
             res.status(500).send('Server error');
        }
}
}


module.exports = {
    usersingupheandler,
    usersinginheandler,
    userlogoutheandler
}