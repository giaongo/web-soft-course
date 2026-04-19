import * as postsApi from "$lib/apis/postsApi.js";
import { parseApiResponse } from "$lib/utils/fetchUtils";
let latestPostsState = $state([]);

const useHomePageState = () => {
    return {
        get latestPosts() {

            return latestPostsState;
        },
        initializeLatestPosts: async (communityId) => {
            console.log("initilize called")
            const response = await postsApi.fetchLatestPosts();
            const posts = await parseApiResponse(response, "Failed to load posts");

            console.log("initialise latest ", posts)

            latestPostsState = [
                ...posts,
            ]

            return latestPostsState;
        },
    }
}

export default useHomePageState;