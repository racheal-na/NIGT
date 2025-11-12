import mongoose from "mongoose"

const AdminSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    middleName: {
        type:String,
        required: true,
    },
    lastName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
},
{timeStamp: true}
)

const Admin = mongoose.model('Admin',AdminSchema)

export default Admin;