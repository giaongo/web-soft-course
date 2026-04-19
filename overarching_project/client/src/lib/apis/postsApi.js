import { PUBLIC_API_URL } from "$env/static/public";
import { authFetch } from "$lib/utils/fetchUtils";

const getPosts = async (communityId) => {
    return await fetch(`${PUBLIC_API_URL}/api/communities/${communityId}/posts`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
};

const getPost = async (communityId, postId) => {
    return await fetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
};

const createPost = async (communityId, postData) => {
    return await authFetch(`${PUBLIC_API_URL}/api/communities/${communityId}/posts`, {
        method: "POST",
        body: JSON.stringify(postData),
    });
};

const deletePost = async (communityId, postId) => {
    return await authFetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}`,
        {
            method: "DELETE",
        }
    );
};

const upVotePost = async (communityId, postId) => {
    return await authFetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}/upvote`,
        {
            method: "POST"
        }
    );
};

const downVotePost = async (communityId, postId) => {
    return await authFetch(
        `${PUBLIC_API_URL}/api/communities/${communityId}/posts/${postId}/downvote`,
        {
            method: "POST"
        }
    );
}

const fetchLatestPosts = async () => {
    return await fetch(`${PUBLIC_API_URL}/api/homepage`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
}


export { getPosts, getPost, createPost, deletePost, upVotePost, downVotePost, fetchLatestPosts };