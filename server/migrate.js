import db from './db.js';

await db.schema.hasTable('rooms').then(exists => {
    if (!exists) {
        return db.schema.createTable('rooms', (table) => {
            table.string('id').primary();
            table.string('room_name').notNullable();
            table.boolean('drawn').defaultTo(false);
        });
    }
});

await db.schema.hasTable('participants').then(exists => {
    if (!exists) {
        return db.schema.createTable('participants', (table) => {
            table.increments('id');
            table.string('room_id').references('id').inTable('rooms');
            table.string('name').notNullable();
            table.string('pw').notNullable();
            table.string('assigned_to').nullable();
            table.boolean('is_creator').notNullable();
        });
    }
});

console.log('Datenbank bereit.');
process.exit(0);