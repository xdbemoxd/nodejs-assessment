import { email, z } from 'zod';

export const singUpSchema = z.object( {
    name : z.string().min( 2 ).max( 50 ),
    email : z.email(),
    password : z.string().min( 8 ).max( 100 ),
});

export const loginSchema = z.object( {
    name : z.string().min( 2 ).max( 50 ),
    password : z.string()
} );

export const resetPasswordSchema = z.object( {
    password : z.string().min( 8 ).max( 100 )
} );

export const forgotPasswordSchema = z.object( {
    email : z.email()
} );