// In-memory storage for comments (Temporary for testing)
let comments = [];

exports.getComments = async (req, res) => {
    try {
        const { taskId } = req.params;
        const taskComments = comments
            .filter(c => c.task === taskId)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        res.status(200).json(taskComments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching comments', error: error.message });
    }
};

exports.createComment = async (req, res) => {
    try {
        const { taskId } = req.params;
        const { userId, content } = req.body;

        // Process uploaded files if any
        const attachments = (req.files || []).map(file => ({
            fileName: file.originalname,
            fileUrl: `http://localhost:5000/uploads/${file.filename}`,
            uploadedAt: new Date()
        }));

        const newComment = {
            _id: Date.now().toString(),
            task: taskId,
            user: { _id: userId, name: 'Demo User', email: 'demo@example.com' },
            content,
            attachments: attachments,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        comments.push(newComment);
        res.status(201).json(newComment);
    } catch (error) {
        res.status(500).json({ message: 'Error creating comment', error: error.message });
    }
};
