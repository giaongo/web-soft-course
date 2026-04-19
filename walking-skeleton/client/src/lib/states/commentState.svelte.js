import * as commentsApi from "$lib/apis/commentsApi.js";
import { parseApiResponse } from "$lib/utils/fetchUtils";

let commentState = $state({});


const toKey = (communityId, postId) => {
    return `${Number(communityId)}:${Number(postId)}`;
};

const useCommentState = () => {
    return {
        get comments() {
            return commentState;
        },

        getPostComments: (communityId, postId) => {
            return commentState[toKey(communityId, postId)] || [];
        },

        initializeComments: async (communityId, postId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);
            const response = await commentsApi.getComments(numericCommunityId, numericPostId);
            const comments = await parseApiResponse(response, "Failed to load comments");
            const key = toKey(numericCommunityId, numericPostId);

            commentState = {
                ...commentState,
                [key]: comments || [],
            };

            return commentState[key];
        },

        addComment: async (communityId, postId, comment) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);
            const response = await commentsApi.createComment(
                numericCommunityId,
                numericPostId,
                comment
            );
            const createdComment = await parseApiResponse(response, "Failed to create comment");
            const key = toKey(numericCommunityId, numericPostId);

            if (createdComment) {
                const existingComments = commentState[key] || [];

                console.log("existing comment", existingComments)

                commentState = {
                    ...commentState,
                    [key]: [...existingComments, createdComment],
                };
            }

            return createdComment;
        },

        removeComment: async (communityId, postId, commentId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);
            const numericCommentId = Number(commentId);
            const response = await commentsApi.deleteComment(
                numericCommunityId,
                numericPostId,
                numericCommentId
            );
            const deletedComment = await parseApiResponse(response, "Failed to delete comment");
            const key = toKey(numericCommunityId, numericPostId);

            commentState = {
                ...commentState,
                [key]: (commentState[key] || []).filter(
                    (comment) => comment.id !== numericCommentId
                ),
            };

            return deletedComment;
        },

        upVoteComment: async (communityId, postId, commentId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);
            const numericCommentId = Number(commentId);
            const response = await commentsApi.upVoteComment(numericCommunityId, numericPostId, numericCommentId)
            const upvotedComment = await parseApiResponse(response, "Failed to upvote comment")

            const key = toKey(numericCommunityId, numericPostId);

            if (upvotedComment) {
                commentState = {
                    ...commentState,
                    [key]: (commentState[key] || []).map((comment) => {
                        if (comment.id === numericCommentId) {
                            return {
                                ...comment,
                                upvotes: upvotedComment.upvotes,
                                downvotes: upvotedComment.downvotes
                            }
                        }
                        return comment;
                    })
                }

            }
            return upvotedComment
        },

        downVoteComment: async (communityId, postId, commentId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);
            const numericCommentId = Number(commentId);
            const response = await commentsApi.downVoteComment(numericCommunityId, numericPostId, numericCommentId)
            const downvotedComment = await parseApiResponse(response, "Failed to upvote comment")

            const key = toKey(numericCommunityId, numericPostId);

            if (downvotedComment) {
                commentState = {
                    ...commentState,
                    [key]: (commentState[key] || []).map((comment) => {
                        if (comment.id === numericCommentId) {
                            return {
                                ...comment,
                                upvotes: downvotedComment.upvotes,
                                downvotes: downvotedComment.downvotes
                            }
                        }
                        return comment;
                    })
                }

            }
            return downvotedComment
        }
    };
};

export default useCommentState;