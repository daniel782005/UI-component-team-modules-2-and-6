import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const DiscussionBoard = ({ taskId, currentUserId }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setSelectedFiles(prev => [...prev, ...files]);
        }
    };

    const removeFile = (index) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleAttachClick = () => {
        fileInputRef.current.click();
    };

    useEffect(() => {
        fetchComments();
    }, [taskId]);

    const fetchComments = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/api/tasks/${taskId}/comments`);
            setComments(response.data);
        } catch (error) {
            console.error('Error fetching comments:', error);
        }
    };

    const handlePostComment = async () => {
        if (!newComment.trim() && selectedFiles.length === 0) return;

        try {
            setIsLoading(true);
            const formData = new FormData();
            formData.append('userId', currentUserId);
            formData.append('content', newComment);

            selectedFiles.forEach(file => {
                formData.append('attachments', file);
            });

            await axios.post(`http://localhost:5000/api/tasks/${taskId}/comments`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            setNewComment('');
            setSelectedFiles([]);
            fetchComments();
        } catch (error) {
            console.error('Error posting comment:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card-premium p-8 mt-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-2xl font-bold text-slate-800">Discussion Board</h3>
                    <p className="text-slate-500 text-sm mt-1">Share your thoughts and collaborate with the team</p>
                </div>
                <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                            U{i}
                        </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-50 flex items-center justify-center text-[10px] font-bold text-indigo-600">
                        +4
                    </div>
                </div>
            </div>

            {/* Comment List */}
            <div className="space-y-6 mb-8 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                {comments.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200">
                        <div className="bg-white w-12 h-12 rounded-full shadow-sm flex items-center justify-center mx-auto mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <p className="text-slate-500 font-medium italic">No comments yet. Start the conversation!</p>
                    </div>
                ) : (
                    comments.map((comment) => (
                        <div key={comment._id} className="group relative flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold shadow-sm">
                                    {(comment.user ? comment.user.name[0] : 'U').toUpperCase()}
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                        {comment.user ? comment.user.name : 'Unknown User'}
                                    </span>
                                    <span className="text-xs font-medium text-slate-400">
                                        {new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-[15px]">{comment.content}</p>

                                {/* Attachments List */}
                                {comment.attachments && comment.attachments.length > 0 && (
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {comment.attachments.map((file, idx) => (
                                            <a
                                                key={idx}
                                                href={file.fileUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center px-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm transition-all"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-slate-400 group-hover:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                                </svg>
                                                {file.fileName}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Input Area */}
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-10 group-focus-within:opacity-25 transition duration-500"></div>
                <div className="relative bg-white rounded-2xl border border-slate-200 p-2 shadow-sm transition-all focus-within:shadow-md focus-within:border-indigo-300">
                    <textarea
                        className="w-full p-4 text-slate-700 bg-transparent border-none focus:ring-0 resize-none min-h-[100px] placeholder:text-slate-400"
                        placeholder="Share your update..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                    />

                    {/* Selected Files Preview */}
                    {selectedFiles.length > 0 && (
                        <div className="px-4 pb-2 flex flex-wrap gap-2">
                            {selectedFiles.map((file, index) => (
                                <div key={index} className="flex items-center bg-indigo-50/50 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-indigo-100 group animate-in fade-in zoom-in duration-200">
                                    <span className="truncate max-w-[120px]">{file.name}</span>
                                    <button onClick={() => removeFile(index)} className="ml-2 text-indigo-400 hover:text-red-500 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex justify-between items-center p-2 pt-2 border-t border-slate-50">
                        <div className="flex gap-2">
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileSelect}
                                className="hidden"
                                multiple
                            />
                            <button
                                onClick={handleAttachClick}
                                className="p-2.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 flex items-center gap-2"
                                title="Attach files"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                </svg>
                                <span className="text-sm font-semibold pr-1">Attach</span>
                            </button>
                        </div>

                        <button
                            onClick={handlePostComment}
                            disabled={isLoading || (!newComment.trim() && selectedFiles.length === 0)}
                            className="btn-primary"
                        >
                            {isLoading ? (
                                <div className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Sending</span>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <span>Post Update</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                    </svg>
                                </div>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DiscussionBoard;
