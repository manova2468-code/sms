import { rateLimit } from "express-rate-limit";
const aiRateLimiter = rateLimit({
    //time limit 1 min
  windowMs: 1*60 * 1000,
  //allow only 5  requests
  limit:5,
  //send rate limit information in header
  standardHeaders:true,
  //Disable old he
  legacyHeaders:false,
 //message after reaching the limit
  message:{
    success:false,
  message:"Too many requests from this IP, please try again after a minute.",
  }
});
export default aiRateLimiter;