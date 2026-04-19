<script>
    import useCommentState from "$lib/states/commentState.svelte";
    import { useAuthState } from "$lib/states/authState.svelte";
    const commentState = useCommentState();
    const authState = useAuthState();
    const { communityId, postId } = $props();
    let isSubmitting = $state(false);
    let errorMessage = $state("");

    const onSubmit = async (event) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);
        const content = String(formData.get("content") || "").trim();

        if (!content) {
            errorMessage = "Please provide comment content";
            return;
        }

        isSubmitting = true;
        errorMessage = "";

        try {
            await commentState.addComment(communityId, postId, { content });
            form.reset();
        } catch (error) {
            errorMessage = error.message;
        } finally {
            isSubmitting = false;
        }
    };
</script>

<section class="auth-shell">
    {#if authState.user}
        <form onsubmit={onSubmit} class="form-card">
            <div class="form-field">
                <label class="form-label" for="comment-content">Comment</label>
                <textarea
                    id="comment-content"
                    placeholder="Comment content"
                    name="content"
                    class="app-input"
                ></textarea>
            </div>

            <button type="submit" disabled={isSubmitting} class="app-button">
                {isSubmitting ? "Posting..." : "Add comment"}
            </button>
        </form>
        {#if errorMessage}
            <div class="notice notice--error" role="alert">{errorMessage}</div>
        {/if}
    {:else}
        <div class="notice notice--info">
            <p class="font-semibold">Sign in to comment</p>
            <p class="mt-1">Replies are enabled once you are logged in.</p>
        </div>
    {/if}
</section>
