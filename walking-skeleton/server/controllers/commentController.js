import * as commentRepository from "../repositories/commentRepository.js";
import * as postRepository from "../repositories/postRepository.js"

// add controller functions here and export them
const create = async (c) => {
    const communityId = Number(c.req.param("communityId"));
    const user = c.get("user");
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const postId = Number(c.req.param("postId"));
    if (!Number.isInteger(postId)) {
        return c.json({ error: "Invalid post id" }, 400);
    }

    const comment = await c.req.json();

    if (!comment.content) {
        return c.json({ error: "Missing required fields" }, 400);
    }

    const result = await commentRepository.create(communityId, postId, comment, user.id);
    return c.json(result, 201);
}

const readAll = async (c) => {
    const communityId = Number(c.req.param("communityId"));
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const postId = Number(c.req.param("postId"));
    if (!Number.isInteger(postId)) {
        return c.json({ error: "Invalid post id" }, 400);
    }
    const comments = await commentRepository.findAll(communityId, postId);

    if (!comments) {
        return c.json({ error: "Comments not found" }, 404);
    }

    return c.json(comments);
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

    const commentId = Number(c.req.param("commentId"));
    if (!Number.isInteger(commentId)) {
        return c.json({ error: "Invalid comment id" }, 400);
    }

    const deletedComment = await commentRepository.deleteById(communityId, postId, commentId, user.id);

    if (!deletedComment) {
        return c.json({ error: "Comment not found" }, 404);
    }

    return c.json(deletedComment);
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

    const commentId = Number(c.req.param("commentId"));
    if (!Number.isInteger(commentId)) {
        return c.json({ error: "Invalid comment id" }, 400);
    }

    const upvotedPost = await postRepository.upVote(user.id, commentId);
    const commentInfo = await commentRepository.findById(communityId, postId, commentId);

    return c.json({
        ...commentInfo,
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

    const commentId = Number(c.req.param("commentId"));
    if (!Number.isInteger(commentId)) {
        return c.json({ error: "Invalid comment id" }, 400);
    }

    const downVotedPost = await postRepository.downVote(user.id, commentId);
    const commentInfo = await commentRepository.findById(communityId, postId, commentId);

    return c.json({
        ...commentInfo,
    })
}



export { create, readAll, deleteOne, upVote, downVote }