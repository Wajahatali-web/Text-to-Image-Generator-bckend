import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import conn from './config/mongodb.js'
import userRouter from './routes/UserRoutes.js'
import imageRouter from './routes/ImageRoutes.js'

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())
await conn()

app.use('/api/user',userRouter)

app.use('/api/image',imageRouter)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

