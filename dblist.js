//找資料庫名稱用 誰把資料庫取test阿

require('dotenv').config();
const { MongoClient } = require('mongodb');

(async () => {
  const client = new MongoClient(process.env.mongo_url);
  await client.connect();
  for (const name of ['test', 'sample_mflix']) {
    const cols = await client.db(name).listCollections().toArray();
    console.log(name, '→', cols.map(c => c.name));
  }
  await client.close();
})();

