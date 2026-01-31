const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let db;

async function getDb() {
  if (!db) {
    await client.connect();
    db = client.db('notes'); // DB名
  }
  return db;
}

module.exports = { getDb };
