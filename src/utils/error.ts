import type { Response } from "express";

export class CustomErrors extends Error {
    public statusCode : number;

    constructor( message : string, statusCode : number ){
        super(message);
        this.statusCode = statusCode;

        Object.setPrototypeOf(this, CustomErrors.prototype);
    }
}

export function CreateCustomError( message : string, statusCode : number ) : CustomErrors {
    return new CustomErrors( message, statusCode );
}

export function HandleControlError(error : unknown, res : Response ) : Response {
    if ( error instanceof CustomErrors ) {
        return res.status( error.statusCode ).json( {
            'status' : 'error',
            'message' : error.message,
        } );
    }

    console.error( 'Unexpect error:', error );

    return res.status( 500 ).json ( {
        'status': 'error',
        'message' : 'internal sevrer error'
    } );

}