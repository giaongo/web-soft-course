import * as communitiesApi from "$lib/apis/communitiesApi.js";
import { parseApiResponse } from "$lib/utils/fetchUtils";
let communityState = $state([]);


const upsertCommunity = (community) => {
    const existingIndex = communityState.findIndex((item) => item.id === community.id);

    if (existingIndex === -1) {
        communityState = [...communityState, community];
        return;
    }

    communityState = communityState.map((item, index) => {
        if (index === existingIndex) {
            return community;
        }

        return item;
    });
};

const useCommunityState = () => {
    return {
        get communities() {
            return communityState;
        },
        getOne: (communityId) => {
            return communityState.find((community) => community.id === Number(communityId));
        },
        initializeCommunities: async () => {
            const response = await communitiesApi.getCommunities();
            const communities = await parseApiResponse(response, "Failed to load communities");
            communityState = communities || [];
            return communityState;
        },
        initializeCommunity: async (communityId) => {
            const response = await communitiesApi.getCommunity(communityId);
            const community = await parseApiResponse(response, "Failed to load community");

            if (community) {
                upsertCommunity(community);
            }

            return community;
        },
        addCommunity: async (community) => {
            const response = await communitiesApi.createCommunity(community);
            const createdCommunity = await parseApiResponse(response, "Failed to create community");

            if (createdCommunity) {
                communityState = [...communityState, createdCommunity];
            }

            return createdCommunity;
        },
        removeCommunity: async (communityId) => {
            const numericCommunityId = Number(communityId);
            const response = await communitiesApi.deleteCommunity(numericCommunityId);
            await parseApiResponse(response, "Failed to delete community");
            communityState = communityState.filter((community) => community.id !== numericCommunityId);
        }
    }
}

export default useCommunityState;