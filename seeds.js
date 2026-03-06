if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}

const mongoose = require('mongoose');
const Tutor = require('./models/Tutor');
const User = require('./models/User');

const dbUrl = process.env.DB_URL || 'mongodb://localhost:27017/edunova-db';
mongoose.connect(dbUrl);
const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
    console.log("Database connected");
});

const seedTutors = [
    {
        name: 'Aditya Gupta',
        subject: 'Mathematics',
        rating: 5,
        experience: 5,
        description: 'Expert in algebra & exam preparation.',
        phone: '+918279763625',
        skills: ['Algebra', 'Calculus', 'Trigonometry']
    },
    {
        name: 'Mr. Bishal Debnath',
        subject: 'Softskill',
        rating: 5,
        experience: 8,
        description: 'Spoken English & grammar specialist.',
        phone: '+919851573940',
        skills: ['English', 'Soft Skills', 'Communication']
    },
    {
        name: 'Amit Singh',
        subject: 'Physics',
        rating: 5,
        experience: 6,
        description: 'Conceptual physics & IIT-JEE prep.',
        phone: '+919876543212',
        skills: ['Classical Mechanics', 'Quantum Mechanics']
    },
    {
        name: 'Kartik Joshi',
        subject: 'Computer Science',
        rating: 4,
        experience: 4,
        description: 'Programming & web development.',
        phone: '+919528316660',
        skills: ['C++', 'Java', 'Python', 'Full Stack']
    }
];

const seedDB = async () => {
    await Tutor.deleteMany({});
    await User.deleteMany({ role: 'tutor' }); // Clear seeded tutors from users

    for (let tutorData of seedTutors) {
        const username = tutorData.name.replace(/\s+/g, '').toLowerCase();
        const user = new User({ 
            email: `${username}@example.com`, 
            username: username, 
            role: 'tutor' 
        });
        
        // Using register method from passport-local-mongoose
        const registeredUser = await User.register(user, 'password123');
        
        const tutor = new Tutor({
            ...tutorData,
            user: registeredUser._id
        });
        await tutor.save();
    }
    console.log("Database seeded!");
};

seedDB().then(() => {
    mongoose.connection.close();
});
