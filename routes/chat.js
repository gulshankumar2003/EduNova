const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');
const User = require('../models/User');

const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.flash('error', 'You must be signed in!');
        return res.redirect('/login');
    }
    next();
};

router.get('/:id', isLoggedIn, async (req, res) => {
    try {
        const receiverId = req.params.id;
        
        // Prevent chatting with self
        if (receiverId === req.user._id.toString()) {
            req.flash('error', 'You cannot chat with yourself!');
            return res.redirect('/chat');
        }

        const receiver = await User.findById(receiverId);
        if (!receiver) {
            req.flash('error', 'User not found!');
            return res.redirect('/chat');
        }

        const messages = await Chat.find({
            $or: [
                { sender: req.user._id, receiver: receiverId },
                { sender: receiverId, receiver: req.user._id }
            ]
        }).sort('createdAt');

        const contacts = await User.find({ _id: { $ne: req.user._id } });
        res.render('chat', { messages, receiver, contacts, onlineUsers: req.onlineUsers });
    } catch (e) {
        req.flash('error', 'Something went wrong!');
        res.redirect('/chat');
    }
});

router.get('/', isLoggedIn, async (req, res) => {
    const contacts = await User.find({ _id: { $ne: req.user._id } });
    res.render('chat', { messages: [], receiver: null, contacts, onlineUsers: req.onlineUsers });
});



module.exports = router;
