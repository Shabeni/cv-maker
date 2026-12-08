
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
	export const SVELTEKIT_FORK: string;
	export const EDITOR: string;
	export const INIT_CWD: string;
	export const MISE_TRUSTED_CONFIG_PATHS: string;
	export const NODE_ENV: string;
	export const OTEL_TRACES_EXPORTER: string;
	export const MISE_YES: string;
	export const ENABLE_TRACING: string;
	export const MISE_DEFAULT_CONFIG_FILENAME: string;
	export const SANDBOXD_SERVICES_JSON: string;
	export const CLOUDFLARE_PLACEMENT_ID: string;
	export const CLOUDFLARE_APPLICATION_ID: string;
	export const SANDBOXD_SNAPSHOTS_ENABLED: string;
	export const __MISE_SHIM: string;
	export const FIGMA_PREVIEW_OAUTH_REDIRECT_URI: string;
	export const SANDBOXD_MEMORY_PRESSURE_KILL_JSON: string;
	export const SANDBOXD_CREATE_CGROUPS: string;
	export const npm_config_global_prefix: string;
	export const FIGMA_AGENT_GIT_CHAT_FEATURE_TYPE: string;
	export const GIT_CONFIG_KEY_1: string;
	export const MCP_PROXY_BASE_URL: string;
	export const FIGARO_SESSION_ID: string;
	export const CLOUDFLARE_LOCATION: string;
	export const SANDBOXD_CHILD_UID: string;
	export const NAMESPACE: string;
	export const CHROMIUM_PATH: string;
	export const COLOR: string;
	export const npm_config_engine_strict: string;
	export const SANDBOXD_RUN_AS_USER: string;
	export const npm_config_store_dir: string;
	export const OTEL_LOGS_EXPORTER: string;
	export const DD_TRACE_ENABLED: string;
	export const GIT_AUTHOR_NAME: string;
	export const DD_OTLP_CONFIG_RECEIVER_PROTOCOLS_HTTP_ENDPOINT: string;
	export const DD_VERSION: string;
	export const SANDBOXD_LISTENERS_JSON: string;
	export const npm_config_user_agent: string;
	export const npm_config_prefix: string;
	export const ACTIVE_WORKSPACE: string;
	export const FIGMA_GITHUB_ACCOUNT_ACCESS_SCOPE: string;
	export const USER: string;
	export const ENV: string;
	export const MCP_PROXY_AUTH_TOKEN: string;
	export const FIGMA_CHAT_FEATURE_TYPE: string;
	export const DD_LOG_LEVEL: string;
	export const FIGMA_CLI_EXPERIMENTAL_FLAGS: string;
	export const FIGMA_CLI_HARNESS_EVENTS: string;
	export const FIGARO_HOME: string;
	export const npm_lifecycle_event: string;
	export const MISE_DATA_DIR: string;
	export const DD_ENV: string;
	export const OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: string;
	export const PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: string;
	export const PROXY_COOKIE_REWRITE_POLICY: string;
	export const npm_command: string;
	export const OTEL_SERVICE_NAME: string;
	export const GH_TOKEN: string;
	export const SHLVL: string;
	export const CLOUDFLARE_REGION: string;
	export const DD_REMOTE_CONFIGURATION_ENABLED: string;
	export const GIT_COMMITTER_NAME: string;
	export const SANDBOXD_CONNECTIVITY_CHECK_ENABLED: string;
	export const GIT_TRACE2_PARENT_SID: string;
	export const SANDBOXD_SHUTDOWN_ANNOUNCE_SECONDS: string;
	export const NODE_EXTRA_CA_CERTS: string;
	export const npm_node_execpath: string;
	export const MISE_PREFER_OFFLINE: string;
	export const FIGMA_CONTENT_API_ACCESS_KEY: string;
	export const DD_APM_ENABLED: string;
	export const FIGARO_TOOL_CALL_ID: string;
	export const FIGMA_PROCESS_ROLE: string;
	export const npm_config_globalconfig: string;
	export const PROXY_PORT: string;
	export const SANDBOXD_IDLE_SHUTDOWN_SECONDS: string;
	export const CONTAINER_PROVIDER: string;
	export const FIGMA_CHAT_THREAD_ID: string;
	export const SANDBOXD_MAX_LIFETIME_DEFERRAL_SECONDS: string;
	export const CLUSTER_NAME: string;
	export const FIGMA_NPM_TOKEN: string;
	export const SANDBOXD_TERMINATION_GRACE_SECONDS: string;
	export const DD_CONVERT_DD_SITE_FQDN_ENABLED: string;
	export const ROUTING_KEY: string;
	export const npm_config_npm_version: string;
	export const npm_package_json: string;
	export const NPM_REGISTRY_PUBLIC_PROXY_ADDRESS: string;
	export const REQUESTS_CA_BUNDLE: string;
	export const CLOUDFLARE_DURABLE_OBJECT_ID: string;
	export const FIGMA_LOOPBACK_SOCKET: string;
	export const DD_SERVICE: string;
	export const GIT_CONFIG_SYSTEM: string;
	export const GIT_CONFIG_VALUE_0: string;
	export const PATH: string;
	export const DD_SOURCE: string;
	export const CLAUDE_BIN_DIRS: string;
	export const DD_HOSTNAME: string;
	export const DD_INSTRUMENTATION_TELEMETRY_ENABLED: string;
	export const GIT_CONFIG_VALUE_1: string;
	export const AI_GATEWAY_BASE_URL: string;
	export const CLOUDFLARE_NODE_ID: string;
	export const DD_TAGS: string;
	export const FIGMA_CLI_EVENT_SOCKET: string;
	export const NPM_CONFIG_USERCONFIG: string;
	export const npm_config_cache: string;
	export const OTEL_TRACES_EXPORT_INTERVAL: string;
	export const NODE: string;
	export const RUNFILES_DIR: string;
	export const CLOUDFLARE_DEPLOYMENT_ID: string;
	export const OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: string;
	export const CONTAINER_ID: string;
	export const npm_lifecycle_script: string;
	export const OTEL_METRICS_EXPORTER: string;
	export const CLAUDE_DEFAULT_LABEL: string;
	export const PAYLOAD_CLI_JSON: string;
	export const CONTROLLER_HTTP_PORT: string;
	export const FIGMA_MAKE_AUTO_COMMIT_FLAG: string;
	export const CLOUDFLARE_COUNTRY_A2: string;
	export const SANDBOXD_SNAPSHOT_STATE_ROOT: string;
	export const npm_config_node_gyp: string;
	export const DD_OTLP_CONFIG_TRACES_ENABLED: string;
	export const FIGMA_CLI_PROMPT_ID: string;
	export const ORIGIN_HOST: string;
	export const npm_package_version: string;
	export const GIT_CONFIG_COUNT: string;
	export const ALLOWED_HOSTS: string;
	export const FIGMA_TELEMETRY_CONTEXT: string;
	export const GIT_AUTHOR_EMAIL: string;
	export const npm_config_noproxy: string;
	export const FIGMA_FILE_ID: string;
	export const PWD: string;
	export const SANDBOX_DIR: string;
	export const GIT_CONFIG_KEY_0: string;
	export const npm_config_local_prefix: string;
	export const npm_package_name: string;
	export const SANDBOXD_LOCAL_API_URL: string;
	export const DD_SITE: string;
	export const _: string;
	export const SANDBOXD_MAX_LIFETIME_SECONDS: string;
	export const DD_LOGS_ENABLED: string;
	export const SANDBOXD_CHILD_GID: string;
	export const HOME: string;
	export const CLAUDE_BINARIES_ROOT: string;
	export const GIT_COMMITTER_EMAIL: string;
	export const npm_config_init_module: string;
	export const npm_execpath: string;
	export const FIGMA_CLI_SESSION_ID: string;
	export const SSL_CERT_FILE: string;
	export const MAKE_IFRAME_INIT_SCRIPT_URL: string;
	export const OTEL_RESOURCE_ATTRIBUTES: string;
	export const FIGMA: string;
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
		SVELTEKIT_FORK: string;
		EDITOR: string;
		INIT_CWD: string;
		MISE_TRUSTED_CONFIG_PATHS: string;
		NODE_ENV: string;
		OTEL_TRACES_EXPORTER: string;
		MISE_YES: string;
		ENABLE_TRACING: string;
		MISE_DEFAULT_CONFIG_FILENAME: string;
		SANDBOXD_SERVICES_JSON: string;
		CLOUDFLARE_PLACEMENT_ID: string;
		CLOUDFLARE_APPLICATION_ID: string;
		SANDBOXD_SNAPSHOTS_ENABLED: string;
		__MISE_SHIM: string;
		FIGMA_PREVIEW_OAUTH_REDIRECT_URI: string;
		SANDBOXD_MEMORY_PRESSURE_KILL_JSON: string;
		SANDBOXD_CREATE_CGROUPS: string;
		npm_config_global_prefix: string;
		FIGMA_AGENT_GIT_CHAT_FEATURE_TYPE: string;
		GIT_CONFIG_KEY_1: string;
		MCP_PROXY_BASE_URL: string;
		FIGARO_SESSION_ID: string;
		CLOUDFLARE_LOCATION: string;
		SANDBOXD_CHILD_UID: string;
		NAMESPACE: string;
		CHROMIUM_PATH: string;
		COLOR: string;
		npm_config_engine_strict: string;
		SANDBOXD_RUN_AS_USER: string;
		npm_config_store_dir: string;
		OTEL_LOGS_EXPORTER: string;
		DD_TRACE_ENABLED: string;
		GIT_AUTHOR_NAME: string;
		DD_OTLP_CONFIG_RECEIVER_PROTOCOLS_HTTP_ENDPOINT: string;
		DD_VERSION: string;
		SANDBOXD_LISTENERS_JSON: string;
		npm_config_user_agent: string;
		npm_config_prefix: string;
		ACTIVE_WORKSPACE: string;
		FIGMA_GITHUB_ACCOUNT_ACCESS_SCOPE: string;
		USER: string;
		ENV: string;
		MCP_PROXY_AUTH_TOKEN: string;
		FIGMA_CHAT_FEATURE_TYPE: string;
		DD_LOG_LEVEL: string;
		FIGMA_CLI_EXPERIMENTAL_FLAGS: string;
		FIGMA_CLI_HARNESS_EVENTS: string;
		FIGARO_HOME: string;
		npm_lifecycle_event: string;
		MISE_DATA_DIR: string;
		DD_ENV: string;
		OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: string;
		PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: string;
		PROXY_COOKIE_REWRITE_POLICY: string;
		npm_command: string;
		OTEL_SERVICE_NAME: string;
		GH_TOKEN: string;
		SHLVL: string;
		CLOUDFLARE_REGION: string;
		DD_REMOTE_CONFIGURATION_ENABLED: string;
		GIT_COMMITTER_NAME: string;
		SANDBOXD_CONNECTIVITY_CHECK_ENABLED: string;
		GIT_TRACE2_PARENT_SID: string;
		SANDBOXD_SHUTDOWN_ANNOUNCE_SECONDS: string;
		NODE_EXTRA_CA_CERTS: string;
		npm_node_execpath: string;
		MISE_PREFER_OFFLINE: string;
		FIGMA_CONTENT_API_ACCESS_KEY: string;
		DD_APM_ENABLED: string;
		FIGARO_TOOL_CALL_ID: string;
		FIGMA_PROCESS_ROLE: string;
		npm_config_globalconfig: string;
		PROXY_PORT: string;
		SANDBOXD_IDLE_SHUTDOWN_SECONDS: string;
		CONTAINER_PROVIDER: string;
		FIGMA_CHAT_THREAD_ID: string;
		SANDBOXD_MAX_LIFETIME_DEFERRAL_SECONDS: string;
		CLUSTER_NAME: string;
		FIGMA_NPM_TOKEN: string;
		SANDBOXD_TERMINATION_GRACE_SECONDS: string;
		DD_CONVERT_DD_SITE_FQDN_ENABLED: string;
		ROUTING_KEY: string;
		npm_config_npm_version: string;
		npm_package_json: string;
		NPM_REGISTRY_PUBLIC_PROXY_ADDRESS: string;
		REQUESTS_CA_BUNDLE: string;
		CLOUDFLARE_DURABLE_OBJECT_ID: string;
		FIGMA_LOOPBACK_SOCKET: string;
		DD_SERVICE: string;
		GIT_CONFIG_SYSTEM: string;
		GIT_CONFIG_VALUE_0: string;
		PATH: string;
		DD_SOURCE: string;
		CLAUDE_BIN_DIRS: string;
		DD_HOSTNAME: string;
		DD_INSTRUMENTATION_TELEMETRY_ENABLED: string;
		GIT_CONFIG_VALUE_1: string;
		AI_GATEWAY_BASE_URL: string;
		CLOUDFLARE_NODE_ID: string;
		DD_TAGS: string;
		FIGMA_CLI_EVENT_SOCKET: string;
		NPM_CONFIG_USERCONFIG: string;
		npm_config_cache: string;
		OTEL_TRACES_EXPORT_INTERVAL: string;
		NODE: string;
		RUNFILES_DIR: string;
		CLOUDFLARE_DEPLOYMENT_ID: string;
		OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: string;
		CONTAINER_ID: string;
		npm_lifecycle_script: string;
		OTEL_METRICS_EXPORTER: string;
		CLAUDE_DEFAULT_LABEL: string;
		PAYLOAD_CLI_JSON: string;
		CONTROLLER_HTTP_PORT: string;
		FIGMA_MAKE_AUTO_COMMIT_FLAG: string;
		CLOUDFLARE_COUNTRY_A2: string;
		SANDBOXD_SNAPSHOT_STATE_ROOT: string;
		npm_config_node_gyp: string;
		DD_OTLP_CONFIG_TRACES_ENABLED: string;
		FIGMA_CLI_PROMPT_ID: string;
		ORIGIN_HOST: string;
		npm_package_version: string;
		GIT_CONFIG_COUNT: string;
		ALLOWED_HOSTS: string;
		FIGMA_TELEMETRY_CONTEXT: string;
		GIT_AUTHOR_EMAIL: string;
		npm_config_noproxy: string;
		FIGMA_FILE_ID: string;
		PWD: string;
		SANDBOX_DIR: string;
		GIT_CONFIG_KEY_0: string;
		npm_config_local_prefix: string;
		npm_package_name: string;
		SANDBOXD_LOCAL_API_URL: string;
		DD_SITE: string;
		_: string;
		SANDBOXD_MAX_LIFETIME_SECONDS: string;
		DD_LOGS_ENABLED: string;
		SANDBOXD_CHILD_GID: string;
		HOME: string;
		CLAUDE_BINARIES_ROOT: string;
		GIT_COMMITTER_EMAIL: string;
		npm_config_init_module: string;
		npm_execpath: string;
		FIGMA_CLI_SESSION_ID: string;
		SSL_CERT_FILE: string;
		MAKE_IFRAME_INIT_SCRIPT_URL: string;
		OTEL_RESOURCE_ATTRIBUTES: string;
		FIGMA: string;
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
