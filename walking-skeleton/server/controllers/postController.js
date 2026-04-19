import * as postRepository from "../repositories/postRepository.js";

// add controller functions here and export them
const create = async (c) => {
    const communityId = Number(c.req.param("communityId"));
    const user = c.get("user");

    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }
    const post = await c.req.json();

    if (!post.title || !post.content) {
        return c.json({ error: "Missing required fields" }, 400);
    }

    const result = await postRepository.create(post, communityId, user.id);
    return c.json(result, 201);
}

const readAll = async (c) => {
    const communityId = Number(c.req.param("communityId"));
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const posts = await postRepository.findAll(communityId);
    return c.json(posts);
}

const readOne = async (c) => {
    const communityId = Number(c.req.param("communityId"));
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const postId = Number(c.req.param("postId"));
    if (!Number.isInteger(postId)) {
        return c.json({ error: "Invalid post id" }, 400);
    }
    const post = await postRepository.findById(communityId, postId);

    if (!post) {
        return c.json({ error: "Post not found" }, 404);
    }

    return c.json(post);

}

const deleteOne = async (c) => {
    const user = c.get("user");
    const communityId = Number(c.req.param("communityId"));
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const postId = Number(c.req.param("postId"));
    if (!Number.isInteger(postId)) {
        return c.json({ error: "Invalid post id" }, 400);
    }

    const deletedPost = await postRepository.deleteById(communityId, postId, user.id);

    if (!deletedPost) {
        return c.json({ error: "Post not found" }, 404);
    }

    return c.json(deletedPost);
}

const upVote = async (c) => {
    const user = c.get("user");
    const communityId = Number(c.req.param("communityId"));
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const postId = Number(c.req.param("postId"));
    if (!Number.isInteger(postId)) {
        return c.json({ error: "Invalid post id" }, 400);
    }

    const upvotedPost = await postRepository.upVote(user.id, postId);
    const postInfo = await postRepository.findById(communityId, postId);
    return c.json({
        ...postInfo,
    })
}

const downVote = async (c) => {
    const user = c.get("user");
    const communityId = Number(c.req.param("communityId"));
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const postId = Number(c.req.param("postId"));
    if (!Number.isInteger(postId)) {
        return c.json({ error: "Invalid post id" }, 400);
    }

    const downVotedPost = await postRepository.downVote(user.id, postId);
    const postInfo = await postRepository.findById(communityId, postId);

    return c.json({
        ...postInfo,
    })
}

const fetchLatestPosts = async (c) => {
    const posts = await postRepository.fetchLatestPosts();
    return c.json(posts)
}



export { create, readOne, readAll, deleteOne, upVote, downVote, fetchLatestPosts }