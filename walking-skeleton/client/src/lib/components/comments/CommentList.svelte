<script>
    import useCommentState from "$lib/states/commentState.svelte";
    import { useAuthState } from "$lib/states/authState.svelte";
    const commentState = useCommentState();
    const authState = useAuthState();
    const { communityId, postId } = $props();
    let errorMessage = $state("");

    const removeComment = async (commentId) => {
        errorMessage = "";

        try {
            await commentState.removeComment(communityId, postId, commentId);
        } catch (error) {
            errorMessage = error.message;
        }
    };
</script>

<section class="content-card">
    <div class="p-6 border-b border-[color:var(--app-border)]">
        <h2 class="section-title">Comments</h2>
        <p class="section-subtitle">Reply directly under the post.</p>
    </div>

    {#if commentState.getPostComments(communityId, postId).length}
        <ul class="comment-stack p-4 sm:p-6">
            {#each commentState.getPostComments(communityId, postId) as comment}
                <li class="comment-card">
                    <div class="flex flex-col gap-4">
                        <p class="detail-copy">{comment.content}</p>

                        <div class="meta-row">
                            <span class="meta-pill">👍 {comment.upvotes}</span>
                            <span class="meta-pill">👎 {comment.downvotes}</span
                            >
                        </div>

                        {#if authState.user}
                            <div
                                class="detail-actions pt-2 border-t border-[color:var(--app-border)]"
                            >
                                {#if authState.user.id === comment.created_by}
                                    <button
                                        onclick={() =>
                                            removeComment(comment.id)}
                                        class="app-button app-button--danger"
                                    >
                                        Remove
                                    </button>
                                {/if}

                                <button
                                    onclick={() =>
                                        commentState.upVoteComment(
                                            communityId,
                                            postId,
                                            comment.id,
                                        )}
                                    class="app-button app-button--secondary"
                                >
                                    Upvote
                                </button>
                                <button
                                    onclick={() =>
                                        commentState.downVoteComment(
                                            communityId,
                                            postId,
                                            comment.id,
                                        )}
                                    class="app-button app-button--secondary"
                                >
                                    Downvote
                                </button>
                            </div>
                        {/if}
                    </div>
                </li>
            {/each}
        </ul>
    {:else}
        <div class="empty-state">
            <p>No comments yet. Start the thread below.</p>
        </div>
    {/if}

    {#if errorMessage.length}
        <div class="notice notice--error mx-4 mb-4 sm:mx-6" role="alert">
            {errorMessage}
        </div>
    {/if}
</section>
