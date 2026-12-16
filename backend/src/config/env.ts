import "dotenv/config";
export const env={port:Number(process.env.PORT)||5000,mongo:process.env.MONGODB_URI||"",client:process.env.CLIENT_URL||"http://localhost:3000",
user:process.env.SMTP_USER||"thecreatorscale@gmail.com",pass:(process.env.SMTP_APP_PASSWORD||"").replace(/\s/g,""),proxy:Number(process.env.TRUST_PROXY)||0};
