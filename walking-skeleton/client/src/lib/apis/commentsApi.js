import { PUBLIC_API_URL } from "$env/static/public";
import { authFetch } from "$lib/utils/fetchUtils";

const getComments = async (communityId, postId) => {
    return await fetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}/comments`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
};

const createComment = async (communityId, postId, commentData) => {
    return await authFetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}/comments`,
        {
            method: "POST",
            body: JSON.stringify(commentData),
        }
    );
};

const deleteComment = async (communityId, postId, commentId) => {
    return await authFetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}/comments/${commentId}`,
        {
            method: "DELETE",
        }
    );
};

const upVoteComment = async (communityId, postId, commentId) => {
    return await authFetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}/comments/${commentId}/upvote`,
        {
            method: "POST"
        }
    );
};

const downVoteComment = async (communityId, postId, commentId) => {
    return await authFetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}/comments/${commentId}/downvote`,
        {
            method: "POST"
        }
    );
}

export { getComments, createComment, deleteComment, upVoteComment, downVoteComment };