import { LIFECYCLE } from "./provider-types.js";

export class Container {
    constructor() {
        this.providers = new Map();
        this.singletons = new Map();
    }

    register({
        token,
        useFactory,
        lifecycle = LIFECYCLE.SINGLETON,
    }) {
        if (!token) {
            throw new Error("Token is required for provider registration.");
        }

        if (typeof useFactory !== "function") {
            throw new Error(`Provider factory for token ${String(token)} must be a function.`);
        }

        if (this.providers.has(token)) {
            throw new Error(`Provider already registered for token ${String(token)}`);
        }

        this.providers.set(token, {
            token,
            useFactory,
            lifecycle,
        });
    }

    resolve(token) {
        const provider = this.providers.get(token);

        if (!provider) {
            throw new Error(`No provider registered for token ${String(token)}`);
        }

        if (provider.lifecycle === LIFECYCLE.SINGLETON) {
            if (!this.singletons.has(token)) {
                console.log(`[Container] Creating singleton ${String(token.description || token)}`);
                const instance = provider.useFactory(this);
                this.singletons.set(token, instance);
            }

            return this.singletons.get(token);
        }

        if (provider.lifecycle === LIFECYCLE.TRANSIENT) {
            console.log(`[Container] Creating transient ${String(token.description || token)}`);
            return provider.useFactory(this);
        }

        throw new Error(`Unsupported lifecycle: ${provider.lifecycle}`);
    }
}