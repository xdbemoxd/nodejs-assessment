import bcrypt from 'bcrypt'

export async function encrypt( textPlain : string) {
 
    const hash = await bcrypt.hash( textPlain, 10 );

    return hash;
    
}

export async function compare( textPlain : string, textHashing : string ) {
    
    return await bcrypt.compare( textPlain, textHashing );

}