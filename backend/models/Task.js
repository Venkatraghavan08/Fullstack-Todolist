const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
    description: String,
    status: { type: String, enum: ['in progress', 'completed'], default: 'in progress' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});
module.exports = mongoose.model('Task', taskSchema);
