<script>
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import { useAuthState } from "$lib/states/authState.svelte.js";

    let message = $state("");
    let errorMessage = $state("");
    let isLoading = $state(false);

    const authState = useAuthState();

    const handleForm = async (e) => {
        e.preventDefault();
        errorMessage = "";
        message = "";
        isLoading = true;

        const formData = new FormData(e.target);
        const { email, password } = Object.fromEntries(formData);

        try {
            if (page.params.action === "login") {
                await authState.login(email, password);
                message = "Login successful! Redirecting...";
                setTimeout(() => goto("/"), 1000);
            } else {
                await authState.register(email, password);
                message = "Registration successful! You can now log in.";
                setTimeout(() => goto("/auth/login"), 2000);
            }
        } catch (error) {
            errorMessage = error.message;
        } finally {
            isLoading = false;
        }
    };
</script>

<section class="auth-shell page-stack">
    <div class="hero-panel">
        <p class="hero-kicker">Account</p>
        <h1 class="hero-title">
            {page.params.action === "login"
                ? "Welcome back"
                : "Create your account"}
        </h1>
        <p class="hero-subtitle">
            {page.params.action === "login"
                ? "Sign in to post, comment, and vote in the communities you follow."
                : "Register to start new communities and participate across the site."}
        </p>
    </div>

    {#if message}
        <div class="notice notice--success" role="status">{message}</div>
    {/if}

    {#if errorMessage}
        <div class="notice notice--error" role="alert">{errorMessage}</div>
    {/if}

    <form onsubmit={handleForm} class="form-card">
        <div class="form-field">
            <label class="form-label" for="email">Email</label>
            <input
                class="app-input"
                id="email"
                name="email"
                type="email"
                placeholder="user@example.com"
                required
            />
        </div>

        <div class="form-field">
            <label class="form-label" for="password">Password</label>
            <input
                class="app-input"
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                required
            />
        </div>

        <button type="submit" disabled={isLoading} class="app-button">
            {isLoading
                ? "Please wait..."
                : page.params.action === "login"
                  ? "Login"
                  : "Register"}
        </button>
    </form>

    <div class="content-card p-4 sm:p-5">
        {#if page.params.action === "login"}
            <p class="muted-text">
                Don't have an account? <a href="/auth/register" class="anchor"
                    >Register here</a
                >
            </p>
        {:else}
            <p class="muted-text">
                Already have an account? <a href="/auth/login" class="anchor"
                    >Login here</a
                >
            </p>
        {/if}
    </div>
</section>
