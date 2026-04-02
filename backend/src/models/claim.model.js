import mongoose from 'mongoose';

const claimSchema = new mongoose.Schema({
    // --- CORE IDs ---
    claimId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    userId: {
        type: String,
        required: true,
        ref: 'User' // Relates to the custom userId, not the Mongo _id
    },

    // --- USER INPUT ---
    category: {
        type: String,
        required: true,
        enum: ['Health', 'Car', 'Ecommerce']
    },
    incidentDate: {
        type: Date,
        required: true
    },
    claimedAmount: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        trim: true
    },
    documentUrl: {
        type: String,
        required: true // URL to the uploaded receipt/invoice
    },
    // Dynamic payload (e.g., license plate for Car, Hospital name for Health)
    specificDetails: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },

    // --- AI & SYSTEM GENERATED ---
    extractedAmount: {
        type: Number,
        default: null
    },
    fraudScore: {
        type: Number, // ML Prediction (0.00 to 1.00)
        default: null
    },
    ruleScore: {
        type: Number, // Logic-based score
        default: null
    },
    finalRiskScore: {
        type: Number,
        default: null
    },

    // --- DECISION (STP) ---
    status: {
        type: String,
        enum: ['PENDING', 'AUTO_APPROVED', 'MANUAL_REVIEW', 'REJECTED'],
        default: 'PENDING'
    },
    aiExplanation: {
        type: String,
        default: "Processing..."
    },

    // --- METADATA (For Dashboard Analytics) ---
    isStp: {
        type: Boolean,
        default: false // True if no human touched it
    },
    processingTimeMs: {
        type: Number,
        default: 0
    },
    reviewedBy: {
        type: String,
        default: null // Will hold Admin ID if manually reviewed
    }
}, { timestamps: true });

export const Claim = mongoose.model('Claim', claimSchema);