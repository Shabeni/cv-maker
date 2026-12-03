
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/private';
 * 
 * console.log(ENVIRONMENT); // => "production"
 * console.log(PUBLIC_BASE_URL); // => throws error during build
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/private' {
	export const MISE_PREFER_OFFLINE: string;
	export const MAKE_IFRAME_INIT_SCRIPT_URL: string;
	export const OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: string;
	export const NODE_EXTRA_CA_CERTS: string;
	export const USER: string;
	export const PROXY_COOKIE_REWRITE_POLICY: string;
	export const SANDBOXD_LISTENERS_JSON: string;
	export const SANDBOXD_CHILD_UID: string;
	export const CONTAINER_PROVIDER: string;
	export const GH_TOKEN: string;
	export const FIGMA_CONTENT_API_ACCESS_KEY: string;
	export const OTEL_METRICS_EXPORTER: string;
	export const SHLVL: string;
	export const OTEL_SERVICE_NAME: string;
	export const SANDBOXD_MEMORY_PRESSURE_KILL_JSON: string;
	export const HOME: string;
	export const DD_CONVERT_DD_SITE_FQDN_ENABLED: string;
	export const PORT: string;
	export const FIGARO_DEFAULT_LABEL: string;
	export const SANDBOXD_MAX_LIFETIME_SECONDS: string;
	export const FIGMA_PREVIEW_OAUTH_STATE_PREFIX: string;
	export const ROUTING_KEY: string;
	export const OTEL_TRACES_EXPORT_INTERVAL: string;
	export const CLOUDFLARE_LOCATION: string;
	export const DD_INSTRUMENTATION_TELEMETRY_ENABLED: string;
	export const DD_TRACE_ENABLED: string;
	export const SSL_CERT_FILE: string;
	export const ENV: string;
	export const FIGARO_BINARIES_ROOT: string;
	export const PROXY_PORT: string;
	export const DD_REMOTE_CONFIGURATION_ENABLED: string;
	export const OTEL_LOGS_EXPORTER: string;
	export const CLUSTER_NAME: string;
	export const CHROMIUM_PATH: string;
	export const SANDBOXD_CREATE_CGROUPS: string;
	export const DD_HOSTNAME: string;
	export const DD_SERVICE: string;
	export const CLOUDFLARE_NODE_ID: string;
	export const FIGMA_PUBLIC_URL: string;
	export const CLOUDFLARE_REGION: string;
	export const NPM_REGISTRY_PUBLIC_PROXY_ADDRESS: string;
	export const FIGMA_PROCESS_ROLE: string;
	export const FIGARO_TOOLS_PORT: string;
	export const GIT_CONFIG_SYSTEM: string;
	export const SANDBOXD_MAX_LIFETIME_DEFERRAL_SECONDS: string;
	export const PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: string;
	export const PATH: string;
	export const NPM_CONFIG_USERCONFIG: string;
	export const DD_APM_ENABLED: string;
	export const REQUESTS_CA_BUNDLE: string;
	export const RUNFILES_DIR: string;
	export const DD_TAGS: string;
	export const CLOUDFLARE_DEPLOYMENT_ID: string;
	export const OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: string;
	export const CLOUDFLARE_DURABLE_OBJECT_ID: string;
	export const CLOUDFLARE_COUNTRY_A2: string;
	export const DD_OTLP_CONFIG_TRACES_ENABLED: string;
	export const CLAUDE_DEFAULT_LABEL: string;
	export const DD_LOG_LEVEL: string;
	export const CONTROLLER_HTTP_PORT: string;
	export const ORIGIN_HOST: string;
	export const ALLOWED_HOSTS: string;
	export const DD_OTLP_CONFIG_RECEIVER_PROTOCOLS_HTTP_ENDPOINT: string;
	export const SANDBOX_DIR: string;
	export const DD_SITE: string;
	export const DD_SOURCE: string;
	export const SANDBOXD_CHILD_GID: string;
	export const NAMESPACE: string;
	export const SANDBOXD_LOCAL_API_URL: string;
	export const SANDBOXD_IDLE_SHUTDOWN_SECONDS: string;
	export const DD_LOGS_ENABLED: string;
	export const DD_ENV: string;
	export const CLAUDE_BINARIES_ROOT: string;
	export const SANDBOXD_SHUTDOWN_ANNOUNCE_SECONDS: string;
	export const SANDBOXD_TERMINATION_GRACE_SECONDS: string;
	export const SANDBOXD_SNAPSHOT_STATE_ROOT: string;
	export const CLAUDE_BIN_DIRS: string;
	export const PWD: string;
	export const CONTAINER_ID: string;
	export const FIGMA: string;
	export const FIGMA_PREVIEW_OAUTH_REDIRECT_URI: string;
	export const OTEL_RESOURCE_ATTRIBUTES: string;
	export const SANDBOXD_RUN_AS_USER: string;
	export const SANDBOXD_SNAPSHOTS_ENABLED: string;
	export const CLOUDFLARE_APPLICATION_ID: string;
	export const DD_VERSION: string;
	export const ENABLE_TRACING: string;
	export const MISE_DEFAULT_CONFIG_FILENAME: string;
	export const SANDBOXD_SERVICES_JSON: string;
	export const CLOUDFLARE_PLACEMENT_ID: string;
	export const NODE_ENV: string;
	export const MISE_TRUSTED_CONFIG_PATHS: string;
	export const MISE_YES: string;
	export const SANDBOXD_CONNECTIVITY_CHECK_ENABLED: string;
	export const OTEL_TRACES_EXPORTER: string;
}

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/public';
 * 
 * console.log(ENVIRONMENT); // => throws error during build
 * console.log(PUBLIC_BASE_URL); // => "http://site.com"
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * 
 * console.log(env.ENVIRONMENT); // => "production"
 * console.log(env.PUBLIC_BASE_URL); // => undefined
 * ```
 */
declare module '$env/dynamic/private' {
	export const env: {
		MISE_PREFER_OFFLINE: string;
		MAKE_IFRAME_INIT_SCRIPT_URL: string;
		OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: string;
		NODE_EXTRA_CA_CERTS: string;
		USER: string;
		PROXY_COOKIE_REWRITE_POLICY: string;
		SANDBOXD_LISTENERS_JSON: string;
		SANDBOXD_CHILD_UID: string;
		CONTAINER_PROVIDER: string;
		GH_TOKEN: string;
		FIGMA_CONTENT_API_ACCESS_KEY: string;
		OTEL_METRICS_EXPORTER: string;
		SHLVL: string;
		OTEL_SERVICE_NAME: string;
		SANDBOXD_MEMORY_PRESSURE_KILL_JSON: string;
		HOME: string;
		DD_CONVERT_DD_SITE_FQDN_ENABLED: string;
		PORT: string;
		FIGARO_DEFAULT_LABEL: string;
		SANDBOXD_MAX_LIFETIME_SECONDS: string;
		FIGMA_PREVIEW_OAUTH_STATE_PREFIX: string;
		ROUTING_KEY: string;
		OTEL_TRACES_EXPORT_INTERVAL: string;
		CLOUDFLARE_LOCATION: string;
		DD_INSTRUMENTATION_TELEMETRY_ENABLED: string;
		DD_TRACE_ENABLED: string;
		SSL_CERT_FILE: string;
		ENV: string;
		FIGARO_BINARIES_ROOT: string;
		PROXY_PORT: string;
		DD_REMOTE_CONFIGURATION_ENABLED: string;
		OTEL_LOGS_EXPORTER: string;
		CLUSTER_NAME: string;
		CHROMIUM_PATH: string;
		SANDBOXD_CREATE_CGROUPS: string;
		DD_HOSTNAME: string;
		DD_SERVICE: string;
		CLOUDFLARE_NODE_ID: string;
		FIGMA_PUBLIC_URL: string;
		CLOUDFLARE_REGION: string;
		NPM_REGISTRY_PUBLIC_PROXY_ADDRESS: string;
		FIGMA_PROCESS_ROLE: string;
		FIGARO_TOOLS_PORT: string;
		GIT_CONFIG_SYSTEM: string;
		SANDBOXD_MAX_LIFETIME_DEFERRAL_SECONDS: string;
		PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: string;
		PATH: string;
		NPM_CONFIG_USERCONFIG: string;
		DD_APM_ENABLED: string;
		REQUESTS_CA_BUNDLE: string;
		RUNFILES_DIR: string;
		DD_TAGS: string;
		CLOUDFLARE_DEPLOYMENT_ID: string;
		OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: string;
		CLOUDFLARE_DURABLE_OBJECT_ID: string;
		CLOUDFLARE_COUNTRY_A2: string;
		DD_OTLP_CONFIG_TRACES_ENABLED: string;
		CLAUDE_DEFAULT_LABEL: string;
		DD_LOG_LEVEL: string;
		CONTROLLER_HTTP_PORT: string;
		ORIGIN_HOST: string;
		ALLOWED_HOSTS: string;
		DD_OTLP_CONFIG_RECEIVER_PROTOCOLS_HTTP_ENDPOINT: string;
		SANDBOX_DIR: string;
		DD_SITE: string;
		DD_SOURCE: string;
		SANDBOXD_CHILD_GID: string;
		NAMESPACE: string;
		SANDBOXD_LOCAL_API_URL: string;
		SANDBOXD_IDLE_SHUTDOWN_SECONDS: string;
		DD_LOGS_ENABLED: string;
		DD_ENV: string;
		CLAUDE_BINARIES_ROOT: string;
		SANDBOXD_SHUTDOWN_ANNOUNCE_SECONDS: string;
		SANDBOXD_TERMINATION_GRACE_SECONDS: string;
		SANDBOXD_SNAPSHOT_STATE_ROOT: string;
		CLAUDE_BIN_DIRS: string;
		PWD: string;
		CONTAINER_ID: string;
		FIGMA: string;
		FIGMA_PREVIEW_OAUTH_REDIRECT_URI: string;
		OTEL_RESOURCE_ATTRIBUTES: string;
		SANDBOXD_RUN_AS_USER: string;
		SANDBOXD_SNAPSHOTS_ENABLED: string;
		CLOUDFLARE_APPLICATION_ID: string;
		DD_VERSION: string;
		ENABLE_TRACING: string;
		MISE_DEFAULT_CONFIG_FILENAME: string;
		SANDBOXD_SERVICES_JSON: string;
		CLOUDFLARE_PLACEMENT_ID: string;
		NODE_ENV: string;
		MISE_TRUSTED_CONFIG_PATHS: string;
		MISE_YES: string;
		SANDBOXD_CONNECTIVITY_CHECK_ENABLED: string;
		OTEL_TRACES_EXPORTER: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://example.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.ENVIRONMENT); // => undefined, not public
 * console.log(env.PUBLIC_BASE_URL); // => "http://example.com"
 * ```
 * 
 * ```
 * 
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
