import type { Request, Response, NextFunction } from "express";
import { ZodType } from 'zod';

export async function ValidateRequest( eschema : ZodType, req : Request, res : Response, next : NextFunction ) {
    try{
        await eschema.parseAsync( req.body );
        next();
    }
    catch( error ){

        if ( error instanceof Error ) {
            
            return res.status( 400 ).json({
                'status' : 'error',
                'message' : 'Validation failed',
                'error' : 'error' in error ? (error as any ).errors : [error.message], 
            })
        }
        next( error );
    }
}
