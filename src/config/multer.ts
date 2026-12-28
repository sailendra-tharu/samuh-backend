import multer from 'multer';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import type { RequestHandler } from 'express';

const uploadDir = path.resolve('uploads/members');
mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },

  filename: (_req, file, cb) => {
    const uniqueName = `${Date.now()}-${randomUUID()}${path
      .extname(file.originalname)
      .toLowerCase()}`;

    cb(null, uniqueName);
  },
});

const allowedMimeTypes = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024, files: 4 },
  fileFilter: (_req, file, cb) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      cb(new Error('Only JPEG, PNG, WebP, or PDF files are allowed'));
      return;
    }
    cb(null, true);
  },
});

const uploadMemberFields = upload.fields([
  { name: 'photo', maxCount: 1 },
  { name: 'photo_url', maxCount: 1 },
  { name: 'citizenship_front', maxCount: 1 },
  { name: 'citizenship_front_url', maxCount: 1 },
  { name: 'citizenship_back', maxCount: 1 },
  { name: 'citizenship_back_url', maxCount: 1 },
  { name: 'dob_document', maxCount: 1 },
  { name: 'dob_url', maxCount: 1 },
]);

export const memberDocumentUpload: RequestHandler = (req, res, next) => {
  uploadMemberFields(req, res, (error?: unknown) => {
    if (!error) return next();

    const uploadError = error as { code?: string; message?: string };
    const status = uploadError.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    return res.status(status).json({
      message: uploadError.message ?? 'Unable to process uploaded documents',
    });
  });
};

export default upload;
