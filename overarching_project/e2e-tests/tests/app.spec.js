// @ts-check
import { expect, test } from "@playwright/test";

const testUser = {
  id: 101,
  email: "member@example.com",
};

const defaultData = () => ({
  communities: [
    {
      id: 1,
      name: "Gardening Club",
      description: "Growing food and sharing seasonal advice.",
      created_by: testUser.id,
    },
    {
      id: 2,
      name: "Book Circle",
      description: "A quiet place for monthly reading notes.",
      created_by: 202,
    },
  ],
  posts: [
    {
      id: 10,
      community_id: 1,
      title: "Compost tips",
      content: "Turn the pile weekly and keep it slightly damp.",
      upvotes: 2,
      downvotes: 0,
      created_by: testUser.id,
    },
    {
      id: 11,
      community_id: 2,
      title: "Next book pick",
      content: "Nominate one short novel for the next meeting.",
      upvotes: 4,
      downvotes: 1,
      comments: 3,
      created_by: 202,
    },
  ],
  comments: [
    {
      id: 100,
      post_id: 10,
      content: "Add dry leaves if the pile gets too wet.",
      upvotes: 1,
      downvotes: 0,
      created_by: testUser.id,
    },
  ],
});

const json = (body, status = 200) => ({
  status,
  contentType: "application/json",
  body: JSON.stringify(body),
});

const notFound = () => json({ error: "Not found" }, 404);

const parseId = (value) => Number.parseInt(value, 10);

async function setupApiMocks(page, overrides = {}) {
  const data = {
    ...defaultData(),
    ...overrides,
  };

  await page.route("**/api/**", async (route) => {
    const request = route.request();
    const method = request.method();
    const path = new URL(request.url()).pathname;
    const parts = path.split("/").filter(Boolean);

    if (method === "GET" && path === "/api/homepage") {
      const latestPosts = data.posts.map((post) => ({
        ...post,
        comments: data.comments.filter((comment) => comment.post_id === post.id)
          .length,
      }));
      await route.fulfill(json(latestPosts));
      return;
    }

    if (path === "/api/auth/login" && method === "POST") {
      if (overrides.loginFails) {
        await route.fulfill(json({ error: "Invalid email or password" }, 401));
        return;
      }

      await route.fulfill(json({ user: testUser, token: "test-token" }));
      return;
    }

    if (path === "/api/auth/register" && method === "POST") {
      const payload = await request.postDataJSON();
      await route.fulfill(json({ user: { id: 303, email: payload.email } }, 201));
      return;
    }

    if (parts[0] === "api" && parts[1] === "communities") {
      if (parts.length === 2 && method === "GET") {
        await route.fulfill(json(data.communities));
        return;
      }

      if (parts.length === 2 && method === "POST") {
        const payload = await request.postDataJSON();
        const community = {
          id: 50,
          name: payload.name,
          description: payload.description,
          created_by: testUser.id,
        };
        data.communities.push(community);
        await route.fulfill(json(community, 201));
        return;
      }

      const communityId = parseId(parts[2]);

      if (parts.length === 3 && method === "GET") {
        await route.fulfill(
          json(data.communities.find((community) => community.id === communityId)) ||
          notFound(),
        );
        return;
      }

      if (parts.length === 3 && method === "DELETE") {
        data.communities = data.communities.filter(
          (community) => community.id !== communityId,
        );
        await route.fulfill(json({ id: communityId }));
        return;
      }

      if (parts[3] === "posts") {
        const postId = parts[4] ? parseId(parts[4]) : null;

        if (parts.length === 4 && method === "GET") {
          await route.fulfill(
            json(data.posts.filter((post) => post.community_id === communityId)),
          );
          return;
        }

        if (parts.length === 4 && method === "POST") {
          const payload = await request.postDataJSON();
          const post = {
            id: 60,
            community_id: communityId,
            title: payload.title,
            content: payload.content,
            upvotes: 0,
            downvotes: 0,
            created_by: testUser.id,
          };
          data.posts.push(post);
          await route.fulfill(json(post, 201));
          return;
        }

        const post = data.posts.find(
          (item) => item.community_id === communityId && item.id === postId,
        );

        if (!post) {
          await route.fulfill(notFound());
          return;
        }

        if (parts.length === 5 && method === "GET") {
          await route.fulfill(json(post));
          return;
        }

        if (parts.length === 5 && method === "DELETE") {
          data.posts = data.posts.filter((item) => item.id !== postId);
          await route.fulfill(json(post));
          return;
        }

        if (parts.length === 6 && method === "POST" && parts[5] === "upvote") {
          post.upvotes += 1;
          await route.fulfill(json(post));
          return;
        }

        if (parts.length === 6 && method === "POST" && parts[5] === "downvote") {
          post.downvotes += 1;
          await route.fulfill(json(post));
          return;
        }

        if (parts[5] === "comments") {
          const commentId = parts[6] ? parseId(parts[6]) : null;

          if (parts.length === 6 && method === "GET") {
            await route.fulfill(
              json(data.comments.filter((comment) => comment.post_id === postId)),
            );
            return;
          }

          if (parts.length === 6 && method === "POST") {
            const payload = await request.postDataJSON();
            const comment = {
              id: 150,
              post_id: postId,
              content: payload.content,
              upvotes: 0,
              downvotes: 0,
              created_by: testUser.id,
            };
            data.comments.push(comment);
            await route.fulfill(json(comment, 201));
            return;
          }

          const comment = data.comments.find((item) => item.id === commentId);

          if (!comment) {
            await route.fulfill(notFound());
            return;
          }

          if (parts.length === 7 && method === "DELETE") {
            data.comments = data.comments.filter((item) => item.id !== commentId);
            await route.fulfill(json(comment));
            return;
          }

          if (parts.length === 8 && method === "POST" && parts[7] === "upvote") {
            comment.upvotes += 1;
            await route.fulfill(json(comment));
            return;
          }

          if (
            parts.length === 8 &&
            method === "POST" &&
            parts[7] === "downvote"
          ) {
            comment.downvotes += 1;
            await route.fulfill(json(comment));
            return;
          }
        }
      }
    }

    await route.fulfill(notFound());
  });

  return data;
}

async function signIn(page) {
  await page.addInitScript(({ user, token }) => {
    window.localStorage.setItem("user", JSON.stringify(user));
    window.localStorage.setItem("token", token);
  }, { user: testUser, token: "test-token" });
}

test("home page shows the product header and empty latest-posts state", async ({
  page,
}) => {
  await setupApiMocks(page, { posts: [] });

  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "A cleaner place to read, post, and join the discussion.",
    }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Browse communities" })).toBeVisible();
  await expect(
    page.getByText("No posts yet. Check back once the feed gets busy."),
  ).toBeVisible();
});

test("home page lists latest posts and links to a post detail page", async ({
  page,
}) => {
  await setupApiMocks(page);

  await page.goto("/");
  await page.getByRole("link", { name: "Compost tips" }).click();

  await expect(page).toHaveURL(/\/communities\/1\/posts\/10$/);
  await expect(page.getByRole("heading", { name: "Compost tips" })).toBeVisible();
  await expect(page.getByText("Turn the pile weekly and keep it slightly damp.")).toBeVisible();
});

test("communities page shows empty state and signed-out creation notice", async ({
  page,
}) => {
  await setupApiMocks(page, { communities: [] });

  await page.goto("/communities");

  await expect(page.getByText("No communities yet. Create one to get started.")).toBeVisible();
  await expect(page.getByText("Sign in to create a community")).toBeVisible();
  await expect(page.getByRole("button", { name: "Add community" })).toHaveCount(0);
});

test("communities page lists communities and opens a community detail", async ({
  page,
}) => {
  await setupApiMocks(page);

  await page.goto("/communities");
  await page.getByRole("link", { name: "Gardening Club" }).click();

  await expect(page).toHaveURL(/\/communities\/1$/);
  await expect(page.getByRole("heading", { name: "Gardening Club" })).toBeVisible();
  await expect(page.getByText("Growing food and sharing seasonal advice.")).toBeVisible();
});

test("register page has register controls and a login link", async ({ page }) => {
  await setupApiMocks(page);

  await page.goto("/auth/register");

  await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(page.getByRole("button", { name: "Register" })).toBeVisible();
  await page.getByRole("link", { name: "Login here" }).click();
  await expect(page).toHaveURL(/\/auth\/login$/);
});


test("community detail shows posts and signed-out posting notice", async ({ page }) => {
  await setupApiMocks(page);

  await page.goto("/communities/1");

  await expect(page.getByRole("heading", { name: "Gardening Club" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Compost tips" })).toBeVisible();
  await expect(page.getByText("Sign in to post")).toBeVisible();
  await expect(page.getByRole("button", { name: "Add post" })).toHaveCount(0);
});

test("signed-in user can upvote and downvote a post from the community page", async ({
  page,
}) => {
  await signIn(page);
  await setupApiMocks(page);

  await page.goto("/communities/1");
  const compostCard = page.getByRole("listitem").filter({ hasText: "Compost tips" });

  await expect(compostCard.getByText("👍 2")).toBeVisible();
  await compostCard.getByRole("button", { name: "Upvote" }).click();
  await expect(compostCard.getByText("👍 3")).toBeVisible();
  await compostCard.getByRole("button", { name: "Downvote" }).click();
  await expect(compostCard.getByText("👎 1")).toBeVisible();
});

test("post detail shows comments and signed-out commenting notice", async ({ page }) => {
  await setupApiMocks(page);

  await page.goto("/communities/1/posts/10");

  await expect(page.getByRole("heading", { name: "Compost tips" })).toBeVisible();
  await expect(page.getByText("Add dry leaves if the pile gets too wet.")).toBeVisible();
  await expect(page.getByText("Sign in to comment")).toBeVisible();
  await expect(page.getByRole("button", { name: "Add comment" })).toHaveCount(0);
});

test("signed-in user can add a comment to a post", async ({ page }) => {
  await signIn(page);
  await setupApiMocks(page);

  await page.goto("/communities/1/posts/10");
  await page.getByLabel("Comment").fill("Kitchen scraps work better when chopped smaller.");
  await page.getByRole("button", { name: "Add comment" }).click();

  await expect(
    page.getByText("Kitchen scraps work better when chopped smaller."),
  ).toBeVisible();
  await expect(page.getByLabel("Comment")).toHaveValue("");
});

test("signed-in user can vote on a comment", async ({ page }) => {
  await signIn(page);
  await setupApiMocks(page);

  await page.goto("/communities/1/posts/10");
  const commentCard = page
    .getByRole("listitem")
    .filter({ hasText: "Add dry leaves if the pile gets too wet." });

  await expect(commentCard.getByText("👍 1")).toBeVisible();
  await commentCard.getByRole("button", { name: "Upvote" }).click();
  await expect(commentCard.getByText("👍 2")).toBeVisible();
  await commentCard.getByRole("button", { name: "Downvote" }).click();
  await expect(commentCard.getByText("👎 1")).toBeVisible();
});
