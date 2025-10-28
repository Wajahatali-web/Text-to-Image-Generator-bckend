import mongoose from 'mongoose'
 
const conn = async()=>{
    mongoose.connection.on('connected',()=>{
        console.log('mongodb connected')
    })

    await mongoose.connect("mongodb://localhost:27017/imagify")
}
export default conn