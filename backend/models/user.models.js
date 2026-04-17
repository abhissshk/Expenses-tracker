
const mongoose=require("mongoose")

const UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    expenses:[
        {
            text:{
                type:String,
                required:true
            },
            amount:{
                       type:String,
                required:true

            },
            createdAt:{
                type:Date,
                default:Date.now
            }
        }
    ]
    
   
},{timestamps:true})

const userModel=mongoose.model("userRegister",UserSchema)
module.exports=userModel