<script>
    import usePostState from "$lib/states/postState.svelte";
    const postState = usePostState();
    const { communityId, postId } = $props();
    const post = $derived(postState.getPost(communityId, postId));
</script>

{#if post}
    <section class="detail-hero">
        <span class="meta-pill">Post</span>
        <h1 class="detail-title">{post.title}</h1>
        <p class="detail-copy">{post.content}</p>

        <div class="meta-row">
            <span class="meta-pill">👍 {post.upvotes}</span>
            <span class="meta-pill">👎 {post.downvotes}</span>
        </div>
    </section>
{:else}
    <div class="empty-state">
        <p>Loading post...</p>
    </div>
{/if}
