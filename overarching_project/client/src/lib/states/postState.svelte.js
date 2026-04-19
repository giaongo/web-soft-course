import * as postsApi from "$lib/apis/postsApi.js";
import { parseApiResponse } from "$lib/utils/fetchUtils";
let postState = $state({});

const upsertPost = (communityId, post) => {
    const numericCommunityId = Number(communityId);
    const existingPosts = postState[numericCommunityId] || [];
    const existingIndex = existingPosts.findIndex((item) => item.id === post.id);

    if (existingIndex === -1) {
        postState = {
            ...postState,
            [numericCommunityId]: [...existingPosts, post],
        };
        return;
    }

    postState = {
        ...postState,
        [numericCommunityId]: existingPosts.map((item, index) => {
            if (index === existingIndex) {
                return post;
            }

            return item;
        }),
    };
};

const usePostState = () => {
    return {
        get posts() {
            return postState;
        },
        getCommunityPosts: (communityId) => {
            return postState[Number(communityId)] || [];
        },
        getPost: (communityId, postId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);

            if (!postState[numericCommunityId]) {
                return null;
            }

            return (
                postState[numericCommunityId].find((post) => post.id === numericPostId) ||
                null
            );
        },
        initializePosts: async (communityId) => {
            const numericCommunityId = Number(communityId);
            const response = await postsApi.getPosts(numericCommunityId);
            const posts = await parseApiResponse(response, "Failed to load posts");

            postState = {
                ...postState,
                [numericCommunityId]: posts.filter((post) => !post.parent_post_id) || [],
            };

            return postState[numericCommunityId];
        },
        initializePost: async (communityId, postId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);
            const response = await postsApi.getPost(numericCommunityId, numericPostId);
            const post = await parseApiResponse(response, "Failed to load post");

            if (post) {
                upsertPost(numericCommunityId, post);
            }

            return post;
        },
        addPost: async (communityId, post) => {
            const numericCommunityId = Number(communityId);
            const response = await postsApi.createPost(numericCommunityId, post);
            const createdPost = await parseApiResponse(response, "Failed to create post");

            if (createdPost) {
                const existingPosts = postState[numericCommunityId] || [];
                postState = {
                    ...postState,
                    [numericCommunityId]: [...existingPosts, createdPost],
                };
            }

            return createdPost;
        },
        removePost: async (communityId, postId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);
            const response = await postsApi.deletePost(numericCommunityId, numericPostId);
            const deletedPost = await parseApiResponse(response, "Failed to delete post");

            postState = {
                ...postState,
                [numericCommunityId]: (postState[numericCommunityId] || []).filter(
                    (post) => post.id !== numericPostId
                ),
            };

            return deletedPost;
        },

        upVotePost: async (communityId, postId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);

            const response = await postsApi.upVotePost(communityId, postId);
            const upvotedPost = await parseApiResponse(response, "Failed to upvote post");
            if (upvotedPost) {
                postState = {
                    ...postState,
                    [numericCommunityId]: (postState[numericCommunityId] || []).map((post) => {
                        if (post.id === numericPostId) {
                            return {
                                ...post,
                                upvotes: upvotedPost.upvotes,
                                downvotes: upvotedPost.downvotes,
                            };
                        }
                        return post;
                    }),
                };
            }
            return upvotedPost;

        },

        downVotePost: async (communityId, postId) => {
            const numericCommunityId = Number(communityId);
            const numericPostId = Number(postId);

            const response = await postsApi.downVotePost(communityId, postId);
            const downvotedPost = await parseApiResponse(response, "Failed to downvote post");
            if (downvotedPost) {
                postState = {
                    ...postState,
                    [numericCommunityId]: (postState[numericCommunityId] || []).map((post) => {
                        if (post.id === numericPostId) {
                            return {
                                ...post,
                                upvotes: downvotedPost.upvotes,
                                downvotes: downvotedPost.downvotes,
                            };
                        }
                        return post;
                    }),
                };
            }

            return downvotedPost;
        }

    }
}
export default usePostState;