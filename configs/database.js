const { default: mongoose } = require('mongoose');
const dotenv = require('./configs');

const database = mongoose
  .connect(dotenv.mongo_url)
  .then(() => console.log('database is connected'))
  .catch(err => console.error(err.message));

module.exports = database