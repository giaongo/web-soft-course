<script>
    import usePostState from "$lib/states/postState.svelte";
    import { useAuthState } from "$lib/states/authState.svelte";
    const postState = usePostState();
    const authState = useAuthState();
    const { communityId } = $props();
    let isSubmitting = $state(false);
    let errorMessage = $state("");

    const onSubmit = async (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const title = String(formData.get("title") || "").trim();
        const content = String(formData.get("content") || "").trim();

        if (!title || !content) {
            errorMessage = "Please provide both title and content";
            return;
        }

        isSubmitting = true;
        errorMessage = "";

        try {
            await postState.addPost(communityId, { title, content });
            event.currentTarget.reset();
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
                <label class="form-label" for="post-title">Post title</label>
                <input
                    id="post-title"
                    type="text"
                    placeholder="Post title"
                    name="title"
                    class="app-input"
                />
            </div>

            <div class="form-field">
                <label class="form-label" for="post-content">Content</label>
                <textarea
                    id="post-content"
                    placeholder="Post content"
                    name="content"
                    class="app-input"
                ></textarea>
            </div>

            <button type="submit" disabled={isSubmitting} class="app-button">
                {isSubmitting ? "Saving..." : "Add post"}
            </button>
        </form>
        {#if errorMessage}
            <div class="notice notice--error" role="alert">{errorMessage}</div>
        {/if}
    {:else}
        <div class="notice notice--info">
            <p class="font-semibold">Sign in to post</p>
            <p class="mt-1">
                New posts are available once your account is active.
            </p>
        </div>
    {/if}
</section>
