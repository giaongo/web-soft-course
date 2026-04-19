<script>
    import usePostState from "$lib/states/postState.svelte";
    import { useAuthState } from "$lib/states/authState.svelte";
    const { communityId } = $props();
    const postState = usePostState();
    const authState = useAuthState();

    let errorMessage = $state("");

    const removePost = async (postId) => {
        errorMessage = "";

        try {
            await postState.removePost(communityId, postId);
        } catch (error) {
            errorMessage = error.message;
        }
    };
</script>

<section class="content-card">
    <div class="p-6 border-b border-[color:var(--app-border)]">
        <h2 class="section-title">Posts</h2>
        <p class="section-subtitle">
            All posts for this community, sorted by activity.
        </p>
    </div>

    {#if errorMessage}
        <div class="notice notice--error mx-4 mt-4 sm:mx-6" role="alert">
            {errorMessage}
        </div>
    {/if}

    {#if postState.getCommunityPosts(communityId).length}
        <ul class="feed-list p-4 sm:p-6">
            {#each postState.getCommunityPosts(communityId) as post}
                <li class="feed-card">
                    <div class="flex flex-col gap-4">
                        <div class="space-y-2">
                            <h3 class="feed-title">
                                <a
                                    href={`/communities/${communityId}/posts/${post.id}`}
                                    class="feed-link">{post.title}</a
                                >
                            </h3>
                            <p class="feed-text">{post.content}</p>
                        </div>

                        <div class="meta-row">
                            <span class="meta-pill">👍 {post.upvotes}</span>
                            <span class="meta-pill">👎 {post.downvotes}</span>
                        </div>

                        <div
                            class="detail-actions pt-2 border-t border-[color:var(--app-border)]"
                        >
                            {#if authState.user && authState.user.id === post.created_by}
                                <button
                                    onclick={() => removePost(post.id)}
                                    class="app-button app-button--danger"
                                >
                                    Remove
                                </button>
                            {/if}

                            {#if authState.user}
                                <button
                                    onclick={() =>
                                        postState.upVotePost(
                                            communityId,
                                            post.id,
                                        )}
                                    class="app-button app-button--secondary"
                                >
                                    Upvote
                                </button>
                                <button
                                    onclick={() =>
                                        postState.downVotePost(
                                            communityId,
                                            post.id,
                                        )}
                                    class="app-button app-button--secondary"
                                >
                                    Downvote
                                </button>
                            {/if}
                        </div>
                    </div>
                </li>
            {/each}
        </ul>
    {:else}
        <div class="empty-state">
            <p>No posts yet. Be the first to create one.</p>
        </div>
    {/if}
</section>
