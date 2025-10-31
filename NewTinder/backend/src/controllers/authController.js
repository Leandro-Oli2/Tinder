import jwt from "jsonwebtoken";
import User from "../models/User.js";

function generateToken(user){
    return jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET, {expiresIn: "1d"});
}

export const register = async(req, res) => {
    try{
        const user = new User(req.body);
        await user.save();
        const token = generateToken(user);
        res.status(201).json({user, token});

    }catch(err){
        res.status(400).json({message: "Erro ao registrar usuario: ", error: err.message});
    }
};

export const login = async (req, res) =>{
    try {
        const { email, password } = req.body;
        const user = await User.findOne({email});
        if(!user || !(await user.comparePassword(password)))
            return res.status(401).json({ message: "Credenciais inválidas" });

        const token = generateToken(user);
        res.json({user, token});  
    } catch (err) {
        res.status(500).json({ message: "Erro ao logar", error: err.message });
    }
};