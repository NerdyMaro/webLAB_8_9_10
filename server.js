require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

// railway gives its own PORT
const port = process.env.PORT || 5000
const uri = process.env.MONGO_URI;

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Connected to MongoDB');
    } catch (error) {
      console.log('database error: ' + error.message);
    }
};
databaseConnect();

app.listen(port, '0.0.0.0', () => {
  console.log(`server is listening on port ${port}`)
});
