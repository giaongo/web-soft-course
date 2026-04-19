<script>
    import { useAuthState } from "$lib/states/authState.svelte.js";
    import Footer from "$lib/components/Footer.svelte";
    import "../app.css";
    let { children } = $props();
    const authState = useAuthState();
</script>

<div class="app-shell">
    <header class="app-topbar">
        <div class="app-topbar-inner">
            <a class="app-brand" href="/">Overarching</a>

            <nav class="app-nav" aria-label="Main navigation">
                <a class="app-nav-link" href="/">Home</a>
                <a class="app-nav-link" href="/communities">Communities</a>
            </nav>

            <div class="app-auth">
                {#if authState.user}
                    <span class="meta-pill">{authState.user.email}</span>
                    <button
                        class="app-button app-button--secondary"
                        onclick={() => authState.logout()}
                    >
                        Logout
                    </button>
                {:else}
                    <span class="meta-pill meta-pill--neutral">Guest mode</span>
                    <div class="auth-links">
                        <a
                            href="/auth/login"
                            class="app-button app-button--secondary">Login</a
                        >
                        <a href="/auth/register" class="app-button">Register</a>
                    </div>
                {/if}
            </div>
        </div>
    </header>

    <main class="page-frame">
        {@render children()}
    </main>

    <Footer />
</div>
