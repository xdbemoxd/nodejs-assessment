import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(import.meta.dirname, '../../.env') });

export const config = {
    port :  process.env.PORT || 3000,
    jwt : {
        secret_key : process.env.SECRET_KEY || '',
        expires : process.env.JWT_EXPIRES_IN || '1h'
    },
    bcrypt : {
        saltRound : parseInt( process.env.SALT_ROUNDS || '10', 10 )
    },
    email : {

        host: process.env.EMAIL_HOST,
        port:process.env.EMAIL_PORT,
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS,

    }
} as const;
