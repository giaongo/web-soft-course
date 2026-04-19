<script>
    import useCommunityState from "$lib/states/communityState.svelte";

    const communityState = useCommunityState();
    let { communityId } = $props();
    const community = $derived(communityState.getOne(communityId));
</script>

{#if community}
    <section class="detail-hero">
        <span class="meta-pill">Community</span>
        <h2 class="detail-title">{community.name}</h2>
        <p class="detail-copy">{community.description}</p>
    </section>
{:else}
    <div class="empty-state">
        <p>Loading community...</p>
    </div>
{/if}
