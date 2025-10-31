import jwt from "jsonwebtoken";

export default function authMiddleware(req, res ,next){
    const authHeader = req.headers.authorization;
    if(!authHeader) return res.status(401).json({message: "token ausente"});

    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err) return res.status(403).json({message: "Token Invalido!"});
        req.user = decoded;
        next();
    });
};