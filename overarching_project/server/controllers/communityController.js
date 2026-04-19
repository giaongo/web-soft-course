import * as communityRepository from "../repositories/communityRepository.js";

// add controller functions here and export them
const create = async (c) => {
    const community = await c.req.json();
    const user = c.get("user");

    if (!community.name || !community.description) {
        return c.json({ error: "Missing required fields" }, 400);
    }

    const result = await communityRepository.create(community, user.id);
    return c.json(result, 201);
}

const readAll = async (c) => {
    const result = await communityRepository.findAll();
    return c.json(result)

}

const readOne = async (c) => {
    const communityId = Number(c.req.param("communityId"));
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const community = await communityRepository.findById(communityId);

    if (!community) {
        return c.json({ error: "Community not found" }, 404);
    }

    return c.json(community);

}

const deleteOne = async (c) => {
    const communityId = Number(c.req.param("communityId"));
    const user = c.get("user");
    if (!Number.isInteger(communityId)) {
        return c.json({ error: "Invalid community id" }, 400);
    }

    const deletedCommunity = await communityRepository.deleteById(communityId, user.id);

    if (!deletedCommunity) {
        return c.json({ error: "Community not found" }, 404);
    }

    return c.json(deletedCommunity);
}

export { create, readOne, readAll, deleteOne }