const jwt = require("jsonwebtoken");
const expressAsyncHandler = require("express-async-handler");
const User = require("../models/UserModel");


const protect = expressAsyncHandler(async(req,res, next) => {
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
           const user = await User.getOneUser(decoded.id);
           if(user){
            user.password = undefined;
            req.user = user
            next()
           }
        } catch (error) {
            console.log(error);
            res.status(401);
            throw new Error("Not authorized, token failed");
        }
    }
    if(!token) {
        res.status(401);
        throw new Error("Not authorized, no token");
        
    };
});

const admin = (req,res,next) => {
    if(req.user && req.user.role === "admin"){
        next()
    }else{
        res.status(403);
        throw new Error("Not authorized as an admin");
        
    }
}

module.exports = { protect, admin };