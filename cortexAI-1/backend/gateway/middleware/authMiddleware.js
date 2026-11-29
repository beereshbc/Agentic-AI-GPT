import redis from "../../shared/redis/redis.js"


export const protect = async(req, res, next)=>{
    try {
        const sessionId = req.cookies?.session
        if (!sessionId) {
            res.status(401).json({message:"Unauthorized Access!"})
        }

        const session = await redis.get(`session-${sessionId}`);
        if (!session) {
            res.status(401).json({message:"Session Expired...Login Again"})
        }

         req.user = JSON.parse(session)
        next();
        
    } catch (error) {
        console.error("Protect Middleware Error:", error)

        if (res.headersSent) {
            return next(error)
        }

        return res.status(500).json({
            message: `Security protect error ${error.message}`
        })
     }
}

export default protect;