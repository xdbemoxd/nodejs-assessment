export interface IUser {
    _id : string;
    name : string;
    email : string;
    password : string;
    isverified : Boolean;
    resetPasswordToken ?: string;
    resetPasswordExpires ?: Date;
    verificactionToken ?: string;
    verificationTokenExpires ?: Date;
    created_at : Date;
    update_at : Date;
}

export interface IUserInput {
    name : string;
    email : string;
    password : string;
}