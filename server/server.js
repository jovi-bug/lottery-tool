import express from 'express';
import cors from 'cors';
import roomRouter from './routes/rooms.js';

const server = express();
const PORT = process.env.PORT || 3000;

server.use(cors())
server.use(express.json());
server.use(express.static('public'));
server.use('/api/rooms', roomRouter);

server.listen(PORT,()=>{
    console.log("Server started on port: " + PORT);
});