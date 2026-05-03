import type { Request, Response } from "express";
import { compare, encrypt } from "../helpers/handlebcrpy.ts";

export async function AutorizeEmail( req : Request, res : Response ) {
    
    const { email, password } = req.body;

    const passwordHash = await encrypt( password );

    console.log( password, passwordHash );

    console.log( await compare( password, passwordHash ) );

    return res.status( 200 ).send( { "messsage" : "all ready" } );
}