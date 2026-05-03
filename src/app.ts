import express from 'express';
import dotenv from 'dotenv';
import routeAuth from './routes/auth.ts';

dotenv.config();

const port = process.env.PORT;

const app = express();

app.use( '/api/v1/auth', routeAuth );

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(port, ()=>{
    console.log(`the api run on port ${port}`);

    return "hello baby";
});

