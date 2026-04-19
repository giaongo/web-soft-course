<script>
    import { page } from "$app/state";
    import PostForm from "$lib/components/posts/PostForm.svelte";
    import Community from "$lib/components/communities/Community.svelte";
    import PostList from "$lib/components/posts/PostList.svelte";
    import useCommunityState from "$lib/states/communityState.svelte";
    import usePostState from "$lib/states/postState.svelte";

    const communityState = useCommunityState();
    const postState = usePostState();
    const communityId = $derived(parseInt(page.params.communityId));
    let errorMessage = $state("");

    $effect(async () => {
        errorMessage = "";

        try {
            await Promise.all([
                communityState.initializeCommunity(communityId),
                postState.initializePosts(communityId),
            ]);
        } catch (error) {
            errorMessage = error.message;
        }
    });
</script>

<section class="page-stack">
    {#if errorMessage}
        <div class="notice notice--error" role="alert">{errorMessage}</div>
    {:else}
        <Community {communityId} />
    {/if}

    <PostList {communityId} />

    <div class="content-card">
        <div class="p-6 border-b border-[color:var(--app-border)]">
            <h2 class="section-title">Start a post</h2>
            <p class="section-subtitle">
                Share an update or ask a question for the community.
            </p>
        </div>
        <div class="p-4 sm:p-6">
            <PostForm {communityId} />
        </div>
    </div>
</section>
