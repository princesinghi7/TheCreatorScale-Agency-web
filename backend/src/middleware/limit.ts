import rateLimit from "express-rate-limit";
export const limit=rateLimit({windowMs:600000,limit:10,message:{message:"Too many attempts. Try again in a few minutes."}});
