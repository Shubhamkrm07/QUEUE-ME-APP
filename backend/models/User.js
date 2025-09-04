const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userschema = new mongoose.Schema({
    name: {type:String, required: true},
    email: {type:String, required: true,unique:true},
    password: {type:String, required: true},
    role: {type:String, enum:['user','admin'],default:'user'},
});
userschema.pre('save',async function(next){
    if(!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt);
    next();
})

//match password while login
userschema.methods.matchPassword = async function(enteredPassword)
{
    return await bcrypt.compare(enteredPassword,this.password);
}
const User = mongoose.model('User',userschema);
module.exports = User;