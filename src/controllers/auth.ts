import type { Request, Response } from "express";
import { compare, encrypt } from "../helpers/handlebcrpy.ts";

export async function AutorizeEmail( req : Request, res : Response ) {
    
    const { email, password } = req.body;

    const passwordHash = await encrypt( password );

    const checkPassword =  await compare( password, passwordHash );

    if ( checkPassword ) {
        
        return res.status( 200 ).send( { "messsage" : "all ready" } );
    
    }else{

        return res.status( 401 ).send( { "message" : "Something went wrong" } );

    }


    
}