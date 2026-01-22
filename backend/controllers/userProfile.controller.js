import UserProfile from "../models/UserProfile.model.js";

export const createProfile = async(req, res) =>{
    const {name, timezone} = req.body;
    try{
        const userProfile = await UserProfile.create({name, timezone});

        return res.status(201).json(userProfile);

    }catch(e){

        return res.status(500).json({error:e.message});

    }
}

export const getUserProfiles = async(req, res) =>{
    try {
        const userProfiles = await UserProfile.find();

        return res.status(200).json({userProfiles});

    } catch (e) {
        
        return res.status(500).json({error:e.message});

    }
}