import type { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'
import { config } from "../config/config.ts";


export interface AuthRequest extends Request {
    userid:string
};

export async function AutenticateToken( req : AuthRequest, res : Response, next : NextFunction ) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split( ' ' )[ 1 ];

    if ( !token ) return res.status( 401 ).json( { "message" : "Authentication token required" } );

    try{
        const decode = jwt.verify( token, config.jwt.secret_key ) as { userId : string };
        req.userid = decode.userId;
        next();
    }
    catch( error ){
        return res.status( 403 ).json( { "message" : "error with token" } );
    }

}



