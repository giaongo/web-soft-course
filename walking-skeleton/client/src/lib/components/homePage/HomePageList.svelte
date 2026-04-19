<script>
    import useHomePageState from "$lib/states/homePageState.svelte";
    const homePageState = useHomePageState();
</script>

<section class="content-card">
    <div class="p-6 border-b border-[color:var(--app-border)]">
        <h2 class="section-title">Latest posts</h2>
        <p class="section-subtitle">
            Fresh conversations from across the site.
        </p>
    </div>

    {#if homePageState.latestPosts.length}
        <ul class="feed-list p-4 sm:p-6">
            {#each homePageState.latestPosts as post}
                <li class="feed-card">
                    <div class="flex flex-col gap-4">
                        <div class="space-y-2">
                            <h3 class="feed-title">
                                <a
                                    href={`/communities/${post.community_id}/posts/${post.id}`}
                                    class="feed-link">{post.title}</a
                                >
                            </h3>
                            <p class="feed-text">{post.content}</p>
                        </div>

                        <div class="meta-row">
                            <span class="meta-pill">👍 {post.upvotes}</span>
                            <span class="meta-pill">👎 {post.downvotes}</span>
                            <span class="meta-pill meta-pill--neutral"
                                >💬 {post.comments}</span
                            >
                        </div>
                    </div>
                </li>
            {/each}
        </ul>
    {:else}
        <div class="empty-state">
            <p>No posts yet. Check back once the feed gets busy.</p>
        </div>
    {/if}
</section>
