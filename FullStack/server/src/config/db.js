import mongoose from 'mongoose'

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("DB Connection Successfully");
    }
    catch(err){
        console.error(err);
    }
}

export default connectDB;