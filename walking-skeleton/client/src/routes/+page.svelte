<script>
    import HomePageList from "$lib/components/homePage/HomePageList.svelte";
    import { useAuthState } from "$lib/states/authState.svelte.js";
    import useHomePageState from "$lib/states/homePageState.svelte";
    const authState = useAuthState();
    const homePageState = useHomePageState();
    let errorMessage = $state("");
    $effect(async () => {
        try {
            await homePageState.initializeLatestPosts();
        } catch (error) {
            errorMessage = error.message;
        }
    });
</script>

<section class="page-stack">
    <div class="hero-panel">
        <p class="hero-kicker">Latest activity</p>
        <h1 class="hero-title">
            A cleaner place to read, post, and join the discussion.
        </h1>
        <p class="hero-subtitle">
            Recent posts from the last few days, surfaced in one place with the
            details that matter most.
        </p>

        <div class="action-row">
            <a href="/communities" class="app-button">Browse communities</a>
            {#if authState.user}
                <span class="meta-pill meta-pill--neutral"
                    >Signed in as {authState.user.email}</span
                >
            {:else}
                <a href="/auth/login" class="app-button app-button--secondary"
                    >Sign in</a
                >
            {/if}
        </div>
    </div>

    {#if errorMessage}
        <div class="notice notice--error" role="alert">{errorMessage}</div>
    {/if}

    <HomePageList />
</section>
