import postgres from "postgres";

const sql = postgres();

const create = async (communityId, postId, comment, userId) => {
    const result = await sql`
    INSERT INTO posts (content, community_id, parent_post_id, created_by)
    VALUES (${comment.content}, ${communityId}, ${postId}, ${userId})
    RETURNING *, 0::int AS upvotes, 0::int AS downvotes`;

    return result[0];
};

const deleteById = async (communityId, postId, commentId, userId) => {
    const result = await sql`
    DELETE FROM posts
    WHERE id = ${commentId} AND community_id = ${communityId} AND parent_post_id = ${postId} AND created_by = ${userId}
    RETURNING *`;

    return result[0];
};

const findAll = async (communityId, postId) => {
    const result = await sql`
    SELECT
        posts.*,
        COALESCE(vote_counts.upvotes, 0)::int AS upvotes,
        COALESCE(vote_counts.downvotes, 0)::int AS downvotes
    FROM posts
    LEFT JOIN (
        SELECT
            post_id,
            COUNT(*) FILTER (WHERE vote = 'upvote')::int AS upvotes,
            COUNT(*) FILTER (WHERE vote = 'downvote')::int AS downvotes
        FROM votes
        GROUP BY post_id
    ) AS vote_counts ON vote_counts.post_id = posts.id
    WHERE parent_post_id = ${postId} AND community_id = ${communityId}`;

    return result;
};

const findById = async (communityId, postId, commentId) => {
    const result = await sql`
    SELECT
        posts.*,
        COALESCE(vote_counts.upvotes, 0)::int AS upvotes,
        COALESCE(vote_counts.downvotes, 0)::int AS downvotes
    FROM posts
    LEFT JOIN (
        SELECT
            post_id,
            COUNT(*) FILTER (WHERE vote = 'upvote')::int AS upvotes,
            COUNT(*) FILTER (WHERE vote = 'downvote')::int AS downvotes
        FROM votes
        GROUP BY post_id
    ) AS vote_counts ON vote_counts.post_id = posts.id
    WHERE id = ${commentId} AND community_id = ${communityId} AND parent_post_id = ${postId}
    `
    return result[0]
}


export { create, deleteById, findAll, findById };