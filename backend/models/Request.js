const mongoose = require('mongoose');
const requestSchema = new mongoose.Schema({
    type: { type: String, enum: ['leave', 'compensation'], required: true },
    message: String,
    status: { type: String, enum: ['pending', 'approved'], default: 'pending' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});
module.exports = mongoose.model('Request', requestSchema);
