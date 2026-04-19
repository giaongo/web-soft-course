import { PUBLIC_API_URL } from "$env/static/public";
import { authFetch } from "$lib/utils/fetchUtils";

const getCommunities = async () => {
    return await fetch(`${PUBLIC_API_URL}/api/communities`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
};

const getCommunity = async (communityId) => {
    return await fetch(`${PUBLIC_API_URL}/api/communities/${communityId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
};

const createCommunity = async (communityData) => {
    return await authFetch(`${PUBLIC_API_URL}/api/communities`, {
        method: "POST",
        body: JSON.stringify(communityData),
    });
};

const deleteCommunity = async (communityId) => {
    return await authFetch(`${PUBLIC_API_URL}/api/communities/${communityId}`, {
        method: "DELETE",
    });
};

export { getCommunities, getCommunity, createCommunity, deleteCommunity };
