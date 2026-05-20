import express from 'express';
import {randomUUID} from 'crypto'
import db from "../db.js";

const roomRouter = express.Router();
const rooms = new Map();

roomRouter.get('/:id', (req, res) => {
    const room = rooms.get(req.params.id);

    if (!room) return res.status(404).send('Room Not Found');

    res.json({
            id: room.id,
            name: room.name,
            creatorName: room.creatorName,
            participants: room.participants,
            drawn: room.drawn,
        }
    );

})
roomRouter.post('/', async (req, res) => {
    const {creatorName, roomName} = req.body;

    if (!creatorName || creatorName.trim() === '') {
        return res.status(400).json({message: 'Name darf nicht leer sein.'});
    }

    if (!roomName || roomName.trim() === '') {
        return res.status(400).json({message: 'Raumname darf nicht leer sein.'});
    }

    const id = randomUUID();

    await db('rooms').insert({
        id: id,
        room_name: roomName,
        creator_name: creatorName,
        drawn: false
    });

    await db('participants').insert({
        room_id: id,
        name: creatorName,
        assigned_to: null
    })

    return res.status(200).send({roomId: id});

})


export default roomRouter;