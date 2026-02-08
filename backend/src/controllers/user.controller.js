import {User} from '../models/user.model.js';

const registerUser = async (req, res) => {
    try {
        const { username, password, email } = req.body;

        if(!username || !password || !email) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({ email:email.toLowerCase() });
        if(existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user =await User.create({
            username,
            email:email.toLowerCase(),
            password,
            loggedIn:false
        });
        res.status(201).json({ message: 'User registered successfully', user: user });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }   
};

const loginUser = async (req, res) => {
    try {
        //check if email and password already exists
        const { email, password } = req.body;

        const user = await User.findOne({ 
            email:email.toLowerCase()
        })

        if(!user) {
            return res.status(400).json({ message: 'Email or password are required' });
        }

        //compare pswd
        /*const isMatch = await user.comparePassword(password);
        if(!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }*/
        
        return res.status(200).json({ message: 'Login successful', user: { id: user._id, username: user.username, email: user.email } });
        

    } catch (error) {
        res.status(500).json({ message: 'Error logging in user', error: error.message });
    }
};


const logoutUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.loggedIn = false;
    await user.save();

    return res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: 'Error logging out user', error: error.message });
  }
};


export { registerUser, loginUser, logoutUser };