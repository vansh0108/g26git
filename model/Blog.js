///create a precise blog schema 
const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true //name is required
    },      
    author: { 
        type: String, 
        required: true,
        }
    });
    const Blog = mongoose.model('Blog', BlogSchema);
module.exports = Blog;