const bcrypt  = require("bcryptjs");
const User = require("../models/UserModel");
const jwt = require('jsonwebtoken');


class UserServices {
    
    constructor() {}

    async getUsers() {
        
        const user = await User.getAllUsers();
        return user;
    }


    async getUserById(userId) {
        
        const user = await User.getOneUser(userId);
        if (!user) {
            throw new Error("User not found");
        }
        return user;
    }

    
    async createNewUser(userData) {
        
        if(!userData.password){
            throw new Error('Password is required'); 
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userData.password, salt);

        const userToCreate = {
            ...userData,
            password: hashedPassword
        }

        const user = await User.createUser(userToCreate);
        user.password = undefined;
        return user;
    };

    async loginUser(email,password){
        const user = await User.findByEmail(email);

        if(user && (await bcrypt.compare(password, user.password))){
            const token = jwt.sign(
                {id:user._id, role: user.role},
                process.env.JWT_SECRET,
                {expiresIn:"1h"}
            );
             console.log("--- SIGNING TOKEN WITH THIS SECRET ---");
            console.log(process.env.JWT_SECRET);
            return {
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                token:token
            };
        }else{
            throw new Error("email or password not found");
            
        }

    }

    async updateUser(userId, userData) {
        if(userData.password) {
            const salt = await bcrypt.genSalt(10);
            userData.password = await bcrypt.hash(userData.password, salt)
        }

        const user = await User.updateUser(userId, userData);
        if (!user) {
            throw new Error("User not found for update");
        }
        return user;
    }

    async deleteUser(userId) {
        
        const user = await User.deleteUser(userId);
        if (!user) {
            throw new Error("User not found for deletion");
        }
        return { message: "User deleted successfully" };
    }
}

module.exports = new UserServices();
