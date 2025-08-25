import {Schema, model, models} from "mongoose";

const userSchema = new Schema({
    name: {type: String},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    phone: {type: String, required: true, unique: true}
})

const User = models.user || model('user', userSchema);
export default User;