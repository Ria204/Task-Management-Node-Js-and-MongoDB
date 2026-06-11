import dotenv from "dotenv";

dotenv.config();

export default {
    db_url : process.env.DB_URL,
    port : process.env.PORT,
    smtp_user : process.env.SMTP_USER,
    smtp_pass : process.env.SMTP_PASS,
    secret_key : process.env.SECRET_KEY,
    bcrypt_salt_round : process.env.BCRYPT_SALT_ROUND,
}