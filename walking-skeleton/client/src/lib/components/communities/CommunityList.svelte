<script>
    import useCommunityState from "$lib/states/communityState.svelte";
    import { useAuthState } from "$lib/states/authState.svelte";

    const communityState = useCommunityState();
    const authState = useAuthState();
    let errorMessage = $state("");

    const removeCommunity = async (communityId) => {
        errorMessage = "";

        try {
            await communityState.removeCommunity(communityId);
        } catch (error) {
            errorMessage = error.message;
        }
    };
</script>

<section class="content-card">
    <div class="p-6 border-b border-[color:var(--app-border)]">
        <h2 class="section-title">Communities</h2>
        <p class="section-subtitle">
            Browse places where people are already talking.
        </p>
    </div>

    <div class="p-4 sm:p-6">
        {#if errorMessage}
            <div class="notice notice--error mb-6" role="alert">
                <p class="font-semibold">Error</p>
                <p>{errorMessage}</p>
            </div>
        {/if}

        {#if communityState.communities.length}
            <ul class="feed-list">
                {#each communityState.communities as community}
                    <li class="feed-card">
                        <div class="flex flex-col gap-3">
                            <div class="space-y-2">
                                <h3 class="feed-title text-[1.35rem]">
                                    <a
                                        href={`/communities/${community.id}`}
                                        class="feed-link">{community.name}</a
                                    >
                                </h3>
                                <p class="feed-text">{community.description}</p>
                            </div>

                            {#if authState.user && authState.user.id === community.created_by}
                                <div
                                    class="detail-actions pt-2 border-t border-[color:var(--app-border)]"
                                >
                                    <button
                                        onclick={async () =>
                                            await removeCommunity(community.id)}
                                        class="app-button app-button--danger"
                                    >
                                        Remove
                                    </button>
                                </div>
                            {/if}
                        </div>
                    </li>
                {/each}
            </ul>
        {:else}
            <div class="empty-state">
                <p>No communities yet. Create one to get started.</p>
            </div>
        {/if}
    </div>
</section>
