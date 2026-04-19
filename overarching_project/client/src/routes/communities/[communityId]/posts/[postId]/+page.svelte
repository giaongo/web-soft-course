<script>
    import { page } from "$app/state";
    import CommentForm from "$lib/components/comments/CommentForm.svelte";
    import CommentList from "$lib/components/comments/CommentList.svelte";
    import Post from "$lib/components/posts/Post.svelte";
    import useCommentState from "$lib/states/commentState.svelte";
    import usePostState from "$lib/states/postState.svelte";

    const commentState = useCommentState();
    const postState = usePostState();
    const communityId = $derived(parseInt(page.params.communityId));
    const postId = $derived(parseInt(page.params.postId));
    let errorMessage = $state("");

    $effect(async () => {
        errorMessage = "";

        try {
            await Promise.all([
                postState.initializePost(communityId, postId),
                commentState.initializeComments(communityId, postId),
            ]);
        } catch (error) {
            errorMessage = error.message;
        }
        console.log("errorMessage ", errorMessage);
    });
</script>

<section class="page-stack">
    {#if errorMessage}
        <div class="notice notice--error" role="alert">{errorMessage}</div>
    {:else}
        <Post {communityId} {postId} />
    {/if}

    <div class="content-card">
        <div class="p-6 border-b border-[color:var(--app-border)]">
            <h2 class="section-title">Add a comment</h2>
            <p class="section-subtitle">
                Keep the conversation moving with a quick reply.
            </p>
        </div>
        <div class="p-4 sm:p-6">
            <CommentForm {communityId} {postId} />
        </div>
    </div>

    <CommentList {communityId} {postId} />
</section>
