import express from 'express';
import db from "../db.js";
import {randomId, hashPassword} from "../helpers.js";

const roomRouter = express.Router();

roomRouter.get('/:id', async (req, res) => {
    const roomId = req.params.id;
    try {
        const room = await db('rooms').where({id: roomId}).first();

        if (!room) return res.status(404).send('Room Not Found');

        res.json({
                id: room.id,
                roomName: room.room_name,
                drawn: room.drawn,
            }
        );
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
})
//Create new room, returns roomId after successful insert into db
roomRouter.post('/new', async (req, res) => {
    const {roomName, creatorName, creatorPW} = req.body;

    if (!creatorName || creatorName.trim() === '') {
        return res.status(400).json({message: 'Name darf nicht leer sein.'});
    }
    if (!roomName || roomName.trim() === '') {
        return res.status(400).json({message: 'Raumname darf nicht leer sein.'});
    }
    if (!creatorPW || creatorPW.trim() === '') {
        return res.status(400).json({message: 'Passwort darf nicht leer sein.'});
    }

    const id = randomId(12);
    const creatorPwHash = await hashPassword(creatorPW)

    await db('rooms').insert({
        id: id,
        room_name: roomName,
        drawn: false
    });

    await db('participants').insert({
        room_id: id,
        name: creatorName,
        pw: creatorPwHash,
        assigned_to: null,
        is_creator: true
    })

    return res.status(200).send({roomId: id});

})


export default roomRouter;