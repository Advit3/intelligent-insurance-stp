import mongoose from 'mongoose';

const stpConfigSchema = new mongoose.Schema({
    configName: {
        type: String,
        default: "global_stp_rules",
        unique: true
    },
    // Claims with a fraud score below this are instantly approved
    autoApproveThreshold: {
        type: Number,
        default: 0.20
    },
    // Claims with a fraud score above this are instantly rejected
    autoRejectThreshold: {
        type: Number,
        default: 0.85
    },
    // Hard cap on money. Claims requesting more than this ALWAYS go to manual review.
    maxStpAmount: {
        type: Number,
        default: 50000
    },
    lastUpdatedBy: {
        type: String,
        default: "SYSTEM_INIT"
    }
}, { timestamps: true });

export const StpConfig = mongoose.model('StpConfig', stpConfigSchema);