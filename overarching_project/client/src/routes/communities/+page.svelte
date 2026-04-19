<script>
    import CommunityForm from "$lib/components/communities/CommunityForm.svelte";
    import CommunityList from "$lib/components/communities/CommunityList.svelte";
    import useCommunityState from "$lib/states/communityState.svelte";

    const communityState = useCommunityState();
    let errorMessage = $state("");

    $effect(async () => {
        try {
            await communityState.initializeCommunities();
        } catch (error) {
            errorMessage = error.message;
        }
    });
</script>

<section class="page-stack">
    <div class="hero-panel">
        <p class="hero-kicker">Communities</p>
        <h1 class="hero-title">Find active groups and start a new one.</h1>
        <p class="hero-subtitle">
            Discover existing communities or create a space around a topic you
            want to own.
        </p>
    </div>

    {#if errorMessage}
        <div class="notice notice--error" role="alert">{errorMessage}</div>
    {:else}
        <CommunityList />
    {/if}

    <div class="content-card">
        <div class="p-6 border-b border-[color:var(--app-border)]">
            <h2 class="section-title">Create a community</h2>
            <p class="section-subtitle">
                Set the name and description in a single pass.
            </p>
        </div>
        <div class="p-4 sm:p-6">
            <CommunityForm />
        </div>
    </div>
</section>
