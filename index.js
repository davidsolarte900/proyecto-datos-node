const dotenv = require(`dotenv`);
const express = require(`express`);
const app = express();
const connectDB = require('./backend/config/db');

dotenv.config({ path:'./backend/.env' });
app.use(express.json());
connectDB();
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`te conectaste al puerto ${PORT}`)
});
