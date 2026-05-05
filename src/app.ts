import express, { type NextFunction, type Request, type Response } from 'express';
import dotenv from 'dotenv';
import routeAuth from './routes/auth.ts';
import helmet from 'helmet'

const app = express();

app.use( helmet() );
app.use( express.urlencoded( { extended: true} ) )

app.use( '/api/v1/auth', routeAuth );

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});


app.use( (err : Error, req:Request, res:Response, next: NextFunction) => {
  
  console.log(err.stack);

  res.status( 500 ).json({
    "status":"error",
    "message":"internal server error"
  });

});

export default app;

