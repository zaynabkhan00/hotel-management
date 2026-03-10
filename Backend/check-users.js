const mongoose = require('mongoose');
const User = require('./Model/Admin/userSchema'); // Adjust path as needed

async function checkUsers() {
    try {
        await mongoose.connect('mongodb://krish2308f_db_user:uZugNXk136gf3KRz@ac-l85oluz-shard-00-00.mxhyffu.mongodb.net:27017,ac-l85oluz-shard-00-01.mxhyffu.mongodb.net:27017,ac-l85oluz-shard-00-02.mxhyffu.mongodb.net:27017/HotelDB?ssl=true&authSource=admin&retryWrites=true&w=majority');
        console.log('Connected to MongoDB');

        const users = await User.find({});

        console.log(`Found ${users.length} users:`);
        users.forEach(u => {
            console.log(`- ID: ${u._id}, Email: ${u.email}, Role: ${u.role}, Status: ${u.status}`);
        });

        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

checkUsers();
