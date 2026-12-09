import mongoose from 'mongoose';

const DataImportManifestSchema = new mongoose.Schema({
  recordId: { type: String, required: true },
  recordType: { type: String, required: true },
  source: { type: String, required: true },
  sourceVersion: { type: String },
  importedAt: { type: Date, default: Date.now }
});

export const DataImportManifest = mongoose.model('DataImportManifest', DataImportManifestSchema);
