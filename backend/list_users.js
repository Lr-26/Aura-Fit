const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const listUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const users = await User.find({}, 'name email lastLogin');
        console.log('--- MongoDB Users ---');
        users.forEach(u => console.log(`- ${u.name} (${u.email}) | Last: ${u.lastLogin}`));
        console.log('---------------------');
        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

listUsers();
