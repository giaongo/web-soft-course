import { hash, verify } from "scrypt";
import * as jwt from "@hono/hono/jwt";
import * as authRepository from "../repositories/authRepository.js";

const JWT_SECRET = "jwt_secret";
const register = async (c) => {
    let email = "";

    try {
        const user = await c.req.json();
        email = user?.email ?? "";

        if (user?.email && user?.password) {
            const passwordHash = hash(user.password);
            await authRepository.create({
                email: user.email,
                password_hash: passwordHash,
            });
        }
    } catch (_error) {
        // Intentionally swallow errors to avoid account enumeration in registration responses.
    }

    return c.json({
        message: `Confirmation email sent to address ${email}.`,
    });
};

const login = async (c) => {
    try {
        const user = await c.req.json();

        const foundUser = await authRepository.findByEmail(user.email);
        if (!foundUser) {
            return c.json({ message: "Incorrect email or password." }, 401);
        }

        const isValid = await verify(user.password, foundUser.password_hash);
        if (!isValid) {
            return c.json({ message: "Incorrect email or password." }, 401);
        }


        const payload = {
            id: foundUser.id,
            email: foundUser.email,
        };
        const token = await jwt.sign(payload, JWT_SECRET);

        return c.json({
            message: "Login successful!",
            user: payload,
            token: token,
        });
    } catch (_error) {
        return c.json({ message: "Incorrect email or password." }, 401);
    }
};

export { login, register };