import mongoose, { mongo } from "mongoose";

const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB!');
    } catch(err) {
        console.log(err);
    }
}

export default connectToDB;