import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        time: { type: Date, default: Date.now },
    }
);

export default mongoose.model('Notes', noteSchema);