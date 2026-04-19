<script>
    import { page } from "$app/state";
    import usePostState from "$lib/states/postState.svelte";
    import PostList from "$lib/components/posts/PostList.svelte";

    const postState = usePostState();
    const communityId = $derived(parseInt(page.params.communityId));

    $effect(async () => {
        try {
            await postState.initializePosts(communityId);
        } catch {
            // Keep this route minimal and let list-level UI handle empty state.
        }
    });
</script>

<PostList {communityId} />
