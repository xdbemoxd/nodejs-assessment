import express from "express";
import { AutorizeEmail } from "../controllers/auth.ts";

const routeAuth = express.Router();

routeAuth.use( express.json() );

routeAuth.post( '/email', AutorizeEmail );


export default routeAuth