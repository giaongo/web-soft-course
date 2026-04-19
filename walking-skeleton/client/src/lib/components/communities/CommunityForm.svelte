<script>
    import { useAuthState } from "$lib/states/authState.svelte.js";
    import useCommunityState from "$lib/states/communityState.svelte";

    const authState = useAuthState();
    const communityState = useCommunityState();
    let errorMessage = $state("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        errorMessage = "";

        const form = event.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const description = String(formData.get("description") || "").trim();

        if (!name || !description) {
            errorMessage = "Both name and description are required";
            return;
        }

        try {
            await communityState.addCommunity({ name, description });
            form.reset();
        } catch (error) {
            errorMessage = error.message;
        }
    };
</script>

<section class="auth-shell">
    {#if authState.user}
        <form onsubmit={handleSubmit} class="form-card">
            <div class="form-field">
                <label class="form-label" for="community-name"
                    >Community name</label
                >
                <input
                    id="community-name"
                    type="text"
                    placeholder="Community name"
                    name="name"
                    class="app-input"
                />
            </div>

            <div class="form-field">
                <label class="form-label" for="community-description"
                    >Description</label
                >
                <textarea
                    id="community-description"
                    placeholder="Community description"
                    name="description"
                    class="app-input"
                ></textarea>
            </div>

            <button type="submit" class="app-button">Add community</button>
        </form>

        {#if errorMessage}
            <div class="notice notice--error" role="alert">{errorMessage}</div>
        {/if}
    {:else}
        <div class="notice notice--info">
            <p class="font-semibold">Sign in to create a community</p>
            <p class="mt-1">
                You can draft a community once you are logged in.
            </p>
        </div>
    {/if}
</section>
