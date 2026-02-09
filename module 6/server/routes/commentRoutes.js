const express = require('express');
const router = express.Router({ mergeParams: true });
const commentController = require('../controllers/commentController');
const multer = require('multer');
const path = require('path');

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage });

// GET /api/tasks/:taskId/comments
router.get('/', commentController.getComments);

// POST /api/tasks/:taskId/comments
router.post('/', upload.array('attachments'), commentController.createComment);

module.exports = router;
