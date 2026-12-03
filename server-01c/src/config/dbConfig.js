import mongoose from 'mongoose'

const dbConfig = async() => {
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("DB Connected");
    }
    catch(err){
        console.log("DB Error", err);
    }
}

export default dbConfig;