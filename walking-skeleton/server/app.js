import { Hono } from "@hono/hono";
import { cors } from "@hono/hono/cors";
import { logger } from "@hono/hono/logger";
// importing database client
import postgres from "postgres";
import * as communityController from "./controllers/communityController.js";
import * as postController from "./controllers/postController.js";
import * as commentController from "./controllers/commentController.js";
import * as authController from "./controllers/authController.js";
import * as middlewares from "./middlewares.js";
const app = new Hono();
// creating an instance of the database client
const sql = postgres();

app.use("/*", cors());
app.use("/*", logger());

let visits = 0;
app.get("/api/visits", (c) => {
  visits++;
  return c.json({ visits });
});

app.get("/api/communities", communityController.readAll);
app.get("/api/communities/:communityId", communityController.readOne);
app.post("/api/communities", middlewares.authenticate, communityController.create);
app.delete("/api/communities/:communityId", middlewares.authenticate, communityController.deleteOne);


app.get("/api/communities/:communityId/posts", postController.readAll);
app.get("/api/communities/:communityId/posts/:postId", postController.readOne);
app.post("/api/communities/:communityId/posts", middlewares.authenticate, postController.create);
app.delete("/api/communities/:communityId/posts/:postId", middlewares.authenticate, postController.deleteOne);
app.post("/api/communities/:communityId/posts/:postId/upvote", middlewares.authenticate, postController.upVote);
app.post("/api/communities/:communityId/posts/:postId/downvote", middlewares.authenticate, postController.downVote);

app.get("/api/communities/:communityId/posts/:postId/comments", commentController.readAll);
app.post("/api/communities/:communityId/posts/:postId/comments", middlewares.authenticate, commentController.create);
app.delete("/api/communities/:communityId/posts/:postId/comments/:commentId", middlewares.authenticate, commentController.deleteOne);

app.post("/api/communities/:communityId/posts/:postId/comments/:commentId/upvote", middlewares.authenticate, commentController.upVote);
app.post("/api/communities/:communityId/posts/:postId/comments/:commentId/downvote", middlewares.authenticate, commentController.downVote);

// Users
app.post("/api/auth/register", authController.register);

app.post("/api/auth/login", authController.login);


//Homepage
app.get("/api/homepage", postController.fetchLatestPosts);

export default app;