import redis from "../../shared/redis/redis"


export const protect = async(req, res, next)=>{
    try {

        const sessionId = req.cookies?.session
        if (!sessionId) {
            res.status(400).json({message:"Unauthorized Access!"})
        }

        const session = await redis.get(`session-${sessionId}`);
        if (!session) {
            res.status(400).json({message:"Session Expired...Login Again"})
        }

         req.user = JSON.parse(session)
        next();
        
    } catch (error) {
        res.status(400).json({message:`Security protect error ${error.message}`})
    }
}

export default protect;