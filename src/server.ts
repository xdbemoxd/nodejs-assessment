import app from "./app.ts";
import { config } from "./config/config.ts";

const startServer = () => {

    try {
    
        app.listen( config.port, () => {
            console.log( `the api run on port ${ config.port }`);
        });
    
    } catch ( error ) {
    
        console.error( 'Failed to start server:', error );
        process.exit( 1 );

    }
}


startServer();