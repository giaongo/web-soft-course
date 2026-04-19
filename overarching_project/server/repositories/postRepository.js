import postgres from "postgres";

const sql = postgres();

const create = async (post, communityId, userId) => {
    const result = await sql`
    INSERT INTO posts (title, content, community_id, created_by)
    VALUES (${post.title}, ${post.content}, ${communityId}, ${userId})
    RETURNING *, 0::int AS upvotes, 0::int AS downvotes`;

    return result[0];
};

const deleteById = async (communityId, postId, userId) => {
    const result = await sql`
    DELETE FROM posts
    WHERE id = ${postId} AND community_id = ${communityId} AND created_by = ${userId}
    RETURNING *`;

    return result[0];
};

const findAll = async (communityId) => {
    return await sql`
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
    WHERE community_id = ${communityId}`;
};

const findById = async (communityId, postId) => {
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
    WHERE id = ${postId} AND community_id = ${communityId}`;

    return result[0];
};

const saveVote = async (userId, postId, vote) => {
    return await sql.begin(async (transaction) => {
        const existingVote = await transaction`
        SELECT vote
        FROM votes
        WHERE user_id = ${userId} AND post_id = ${postId}
        LIMIT 1`;

        if (existingVote.length > 0) {
            await transaction`
            DELETE FROM votes
            WHERE user_id = ${userId} AND post_id = ${postId}`;
        }

        const result = await transaction`
        INSERT INTO votes (user_id, post_id, vote)
        VALUES (${userId}, ${postId}, ${vote})
        RETURNING *`;

        return result[0];
    });
};

const upVote = async (userId, postId) => {
    return await saveVote(userId, postId, 'upvote');
}

const downVote = async (userId, postId) => {
    return await saveVote(userId, postId, 'downvote');
}

const fetchLatestPosts = async () => {
    const result = await sql`
    SELECT
        posts.*,
        COALESCE(vote_counts.upvotes, 0)::int AS upvotes,
        COALESCE(vote_counts.downvotes, 0)::int AS downvotes, 
        COALESCE(comments_count.comments, 0)::int AS comments
    FROM posts
    LEFT JOIN (
        SELECT
            post_id,
            COUNT(*) FILTER (WHERE vote = 'upvote')::int AS upvotes,
            COUNT(*) FILTER (WHERE vote = 'downvote')::int AS downvotes
        FROM votes
        GROUP BY post_id
    ) AS vote_counts ON vote_counts.post_id = posts.id

    LEFT JOIN (
        SELECT 
            parent_post_id,
            COUNT(*)::int AS comments
        FROM posts
        WHERE parent_post_id IS NOT NULL
        GROUP BY parent_post_id
    ) AS comments_count ON posts.id = comments_count.parent_post_id

    WHERE posts.parent_post_id IS NULL
      AND posts.created_at >= CURRENT_TIMESTAMP - INTERVAL '3 days'

    ORDER BY posts.created_at DESC
    `;

    return result
}


export { create, deleteById, findAll, findById, upVote, downVote, fetchLatestPosts };