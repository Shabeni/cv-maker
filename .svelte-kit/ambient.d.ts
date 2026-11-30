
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
	export const NODE_ENV: string;
	export const MISE_TRUSTED_CONFIG_PATHS: string;
	export const FIGARO_LOCAL_MEDIA_ROOT: string;
	export const MISE_YES: string;
	export const ENABLE_TRACING: string;
	export const FIGARO_PROVIDERS_JSON: string;
	export const MISE_DEFAULT_CONFIG_FILENAME: string;
	export const SANDBOXD_SERVICES_JSON: string;
	export const CLOUDFLARE_PLACEMENT_ID: string;
	export const CLOUDFLARE_APPLICATION_ID: string;
	export const FIGARO_CONFINE_PATHS: string;
	export const SANDBOXD_SNAPSHOTS_ENABLED: string;
	export const FIGMA_PREVIEW_OAUTH_REDIRECT_URI: string;
	export const FIGMA: string;
	export const CONTAINER_ID: string;
	export const MCP_PROXY_BASE_URL: string;
	export const PWD: string;
	export const npm_config_init_module: string;
	export const npm_config_globalconfig: string;
	export const DD_AGENT_HOST: string;
	export const FIGARO_DATA_DIR: string;
	export const FIGARO_CONFIG_DIR: string;
	export const SANDBOXD_SHUTDOWN_ANNOUNCE_SECONDS: string;
	export const DD_ENV: string;
	export const FIGMA_CLI_TOOL_EXECUTION_TOKEN: string;
	export const FIGARO_STORAGE_METRICS_VERSION: string;
	export const CLAUDE_BIN_DIRS: string;
	export const SANDBOXD_IDLE_SHUTDOWN_SECONDS: string;
	export const SANDBOXD_MEMORY_PRESSURE_KILL_JSON: string;
	export const npm_config_global_prefix: string;
	export const FIGMA_AGENT_GIT_CHAT_FEATURE_TYPE: string;
	export const CLOUDFLARE_LOCATION: string;
	export const CHROMIUM_PATH: string;
	export const COLOR: string;
	export const npm_config_engine_strict: string;
	export const SANDBOXD_RUN_AS_USER: string;
	export const OPENAI_API_KEY: string;
	export const npm_config_store_dir: string;
	export const FIGARO_STORAGE_METRICS_ENABLED: string;
	export const DD_REMOTE_CONFIGURATION_ENABLED: string;
	export const FIGARO_MCP_TOKEN: string;
	export const FIGARO_WEB_SEARCH_AUTH_TOKEN: string;
	export const FIGARO_STORAGE_METRICS_WORKLOAD: string;
	export const FIGARO_OTEL_REDACT_PATHS: string;
	export const ROUTING_KEY: string;
	export const OTEL_SDK_DISABLED: string;
	export const DD_VERSION: string;
	export const SANDBOXD_LISTENERS_JSON: string;
	export const PROXY_COOKIE_REWRITE_POLICY: string;
	export const npm_config_user_agent: string;
	export const MCP_PROXY_AUTH_TOKEN: string;
	export const FIGMA_CHAT_FEATURE_TYPE: string;
	export const DD_LOG_LEVEL: string;
	export const FIGMA_CURRENT_MESSAGE_ATTACHMENT_IDS_BASE64: string;
	export const NAMESPACE: string;
	export const SANDBOXD_CHILD_UID: string;
	export const FIGMA_CLI_TOOL_EXECUTION_EVENTS: string;
	export const CLAUDE_BINARIES_ROOT: string;
	export const HOME: string;
	export const CONTROLLER_TOKEN_SHA256: string;
	export const USER: string;
	export const OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: string;
	export const PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: string;
	export const npm_command: string;
	export const OTEL_SERVICE_NAME: string;
	export const npm_node_execpath: string;
	export const FIGARO_TOOLS_PORT: string;
	export const MISE_PREFER_OFFLINE: string;
	export const SANDBOXD_CREATE_CGROUPS: string;
	export const CLOUDFLARE_COUNTRY_A2: string;
	export const DD_AGENT_PORT: string;
	export const GH_TOKEN: string;
	export const SHLVL: string;
	export const ACTIVE_WORKSPACE: string;
	export const npm_config_prefix: string;
	export const npm_execpath: string;
	export const OTEL_RESOURCE_ATTRIBUTES: string;
	export const FIGMA_CLI_SESSION_ID: string;
	export const SSL_CERT_FILE: string;
	export const MAKE_IFRAME_INIT_SCRIPT_URL: string;
	export const DD_HOSTNAME: string;
	export const DD_INSTRUMENTATION_TELEMETRY_ENABLED: string;
	export const FIGMA_CONTENT_API_ACCESS_KEY: string;
	export const DD_APM_ENABLED: string;
	export const FIGARO_TOOL_CALL_ID: string;
	export const FIGMA_PROCESS_ROLE: string;
	export const TRACEPARENT: string;
	export const PROXY_PORT: string;
	export const CONTAINER_PROVIDER: string;
	export const SANDBOXD_TERMINATION_GRACE_SECONDS: string;
	export const FIGMA_CHAT_THREAD_ID: string;
	export const SANDBOXD_MAX_LIFETIME_DEFERRAL_SECONDS: string;
	export const CLUSTER_NAME: string;
	export const DD_CONVERT_DD_SITE_FQDN_ENABLED: string;
	export const OPENAI_BASE_URL: string;
	export const FIGARO_STORAGE_METRICS_ENDPOINT: string;
	export const TRACESTATE: string;
	export const FIGMA_CLI_HARNESS_EVENTS: string;
	export const SBOX_AGENT_TELEMETRY_ENABLED: string;
	export const FIGMA_CLI_EXPERIMENTAL_FLAGS: string;
	export const FIGMA_GITHUB_ACCOUNT_ACCESS_SCOPE: string;
	export const OTEL_EXPORTER_OTLP_HEADERS: string;
	export const CLOUDFLARE_REGION: string;
	export const npm_config_npm_version: string;
	export const FIGARO_SESSION_ID: string;
	export const FIGARO_BINARIES_ROOT: string;
	export const FIGARO_STATE_DIR: string;
	export const ANTHROPIC_BASE_URL: string;
	export const npm_package_json: string;
	export const NPM_REGISTRY_PUBLIC_PROXY_ADDRESS: string;
	export const REQUESTS_CA_BUNDLE: string;
	export const CLOUDFLARE_DURABLE_OBJECT_ID: string;
	export const FIGMA_LOOPBACK_SOCKET: string;
	export const DD_SERVICE: string;
	export const GIT_CONFIG_SYSTEM: string;
	export const PATH: string;
	export const DD_SOURCE: string;
	export const SANDBOXD_CONNECTIVITY_CHECK_ENABLED: string;
	export const GIT_TRACE2_PARENT_SID: string;
	export const FIGMA_MAKE_AGENT_ERROR_FEEDBACK_ENABLED: string;
	export const FIGMA_CLI_EVENT_SOCKET: string;
	export const NPM_CONFIG_USERCONFIG: string;
	export const npm_config_cache: string;
	export const OTEL_TRACES_EXPORT_INTERVAL: string;
	export const NODE: string;
	export const ENV: string;
	export const CONTROLLER_TOKEN: string;
	export const RUNFILES_DIR: string;
	export const AI_GATEWAY_BASE_URL: string;
	export const CLOUDFLARE_NODE_ID: string;
	export const DD_TAGS: string;
	export const CLOUDFLARE_DEPLOYMENT_ID: string;
	export const OTEL_EXPORTER_OTLP_ENDPOINT: string;
	export const npm_lifecycle_script: string;
	export const CLAUDE_DEFAULT_LABEL: string;
	export const PAYLOAD_CLI_JSON: string;
	export const CONTROLLER_HTTP_PORT: string;
	export const SANDBOXD_SNAPSHOT_STATE_ROOT: string;
	export const npm_config_node_gyp: string;
	export const DD_OTLP_CONFIG_TRACES_ENABLED: string;
	export const FIGMA_CLI_PROMPT_ID: string;
	export const FIGARO_DIAGNOSTIC_TRACE: string;
	export const ORIGIN_HOST: string;
	export const NODE_EXTRA_CA_CERTS: string;
	export const ANTHROPIC_AUTH_TOKEN: string;
	export const npm_package_version: string;
	export const npm_lifecycle_event: string;
	export const ALLOWED_HOSTS: string;
	export const DD_OTLP_CONFIG_RECEIVER_PROTOCOLS_HTTP_ENDPOINT: string;
	export const FIGMA_TELEMETRY_CONTEXT: string;
	export const npm_config_noproxy: string;
	export const FIGMA_FILE_ID: string;
	export const FIGARO_DEFAULT_LABEL: string;
	export const SANDBOX_DIR: string;
	export const FIGARO_VAULT_DIR: string;
	export const DD_TRACE_ENABLED: string;
	export const GOOGLE_CLOUD_PROJECT: string;
	export const npm_config_local_prefix: string;
	export const npm_package_name: string;
	export const SANDBOXD_LOCAL_API_URL: string;
	export const DD_SITE: string;
	export const _: string;
	export const SANDBOXD_MAX_LIFETIME_SECONDS: string;
	export const DD_LOGS_ENABLED: string;
	export const SANDBOXD_CHILD_GID: string;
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
		NODE_ENV: string;
		MISE_TRUSTED_CONFIG_PATHS: string;
		FIGARO_LOCAL_MEDIA_ROOT: string;
		MISE_YES: string;
		ENABLE_TRACING: string;
		FIGARO_PROVIDERS_JSON: string;
		MISE_DEFAULT_CONFIG_FILENAME: string;
		SANDBOXD_SERVICES_JSON: string;
		CLOUDFLARE_PLACEMENT_ID: string;
		CLOUDFLARE_APPLICATION_ID: string;
		FIGARO_CONFINE_PATHS: string;
		SANDBOXD_SNAPSHOTS_ENABLED: string;
		FIGMA_PREVIEW_OAUTH_REDIRECT_URI: string;
		FIGMA: string;
		CONTAINER_ID: string;
		MCP_PROXY_BASE_URL: string;
		PWD: string;
		npm_config_init_module: string;
		npm_config_globalconfig: string;
		DD_AGENT_HOST: string;
		FIGARO_DATA_DIR: string;
		FIGARO_CONFIG_DIR: string;
		SANDBOXD_SHUTDOWN_ANNOUNCE_SECONDS: string;
		DD_ENV: string;
		FIGMA_CLI_TOOL_EXECUTION_TOKEN: string;
		FIGARO_STORAGE_METRICS_VERSION: string;
		CLAUDE_BIN_DIRS: string;
		SANDBOXD_IDLE_SHUTDOWN_SECONDS: string;
		SANDBOXD_MEMORY_PRESSURE_KILL_JSON: string;
		npm_config_global_prefix: string;
		FIGMA_AGENT_GIT_CHAT_FEATURE_TYPE: string;
		CLOUDFLARE_LOCATION: string;
		CHROMIUM_PATH: string;
		COLOR: string;
		npm_config_engine_strict: string;
		SANDBOXD_RUN_AS_USER: string;
		OPENAI_API_KEY: string;
		npm_config_store_dir: string;
		FIGARO_STORAGE_METRICS_ENABLED: string;
		DD_REMOTE_CONFIGURATION_ENABLED: string;
		FIGARO_MCP_TOKEN: string;
		FIGARO_WEB_SEARCH_AUTH_TOKEN: string;
		FIGARO_STORAGE_METRICS_WORKLOAD: string;
		FIGARO_OTEL_REDACT_PATHS: string;
		ROUTING_KEY: string;
		OTEL_SDK_DISABLED: string;
		DD_VERSION: string;
		SANDBOXD_LISTENERS_JSON: string;
		PROXY_COOKIE_REWRITE_POLICY: string;
		npm_config_user_agent: string;
		MCP_PROXY_AUTH_TOKEN: string;
		FIGMA_CHAT_FEATURE_TYPE: string;
		DD_LOG_LEVEL: string;
		FIGMA_CURRENT_MESSAGE_ATTACHMENT_IDS_BASE64: string;
		NAMESPACE: string;
		SANDBOXD_CHILD_UID: string;
		FIGMA_CLI_TOOL_EXECUTION_EVENTS: string;
		CLAUDE_BINARIES_ROOT: string;
		HOME: string;
		CONTROLLER_TOKEN_SHA256: string;
		USER: string;
		OTEL_EXPORTER_OTLP_TRACES_PROTOCOL: string;
		PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD: string;
		npm_command: string;
		OTEL_SERVICE_NAME: string;
		npm_node_execpath: string;
		FIGARO_TOOLS_PORT: string;
		MISE_PREFER_OFFLINE: string;
		SANDBOXD_CREATE_CGROUPS: string;
		CLOUDFLARE_COUNTRY_A2: string;
		DD_AGENT_PORT: string;
		GH_TOKEN: string;
		SHLVL: string;
		ACTIVE_WORKSPACE: string;
		npm_config_prefix: string;
		npm_execpath: string;
		OTEL_RESOURCE_ATTRIBUTES: string;
		FIGMA_CLI_SESSION_ID: string;
		SSL_CERT_FILE: string;
		MAKE_IFRAME_INIT_SCRIPT_URL: string;
		DD_HOSTNAME: string;
		DD_INSTRUMENTATION_TELEMETRY_ENABLED: string;
		FIGMA_CONTENT_API_ACCESS_KEY: string;
		DD_APM_ENABLED: string;
		FIGARO_TOOL_CALL_ID: string;
		FIGMA_PROCESS_ROLE: string;
		TRACEPARENT: string;
		PROXY_PORT: string;
		CONTAINER_PROVIDER: string;
		SANDBOXD_TERMINATION_GRACE_SECONDS: string;
		FIGMA_CHAT_THREAD_ID: string;
		SANDBOXD_MAX_LIFETIME_DEFERRAL_SECONDS: string;
		CLUSTER_NAME: string;
		DD_CONVERT_DD_SITE_FQDN_ENABLED: string;
		OPENAI_BASE_URL: string;
		FIGARO_STORAGE_METRICS_ENDPOINT: string;
		TRACESTATE: string;
		FIGMA_CLI_HARNESS_EVENTS: string;
		SBOX_AGENT_TELEMETRY_ENABLED: string;
		FIGMA_CLI_EXPERIMENTAL_FLAGS: string;
		FIGMA_GITHUB_ACCOUNT_ACCESS_SCOPE: string;
		OTEL_EXPORTER_OTLP_HEADERS: string;
		CLOUDFLARE_REGION: string;
		npm_config_npm_version: string;
		FIGARO_SESSION_ID: string;
		FIGARO_BINARIES_ROOT: string;
		FIGARO_STATE_DIR: string;
		ANTHROPIC_BASE_URL: string;
		npm_package_json: string;
		NPM_REGISTRY_PUBLIC_PROXY_ADDRESS: string;
		REQUESTS_CA_BUNDLE: string;
		CLOUDFLARE_DURABLE_OBJECT_ID: string;
		FIGMA_LOOPBACK_SOCKET: string;
		DD_SERVICE: string;
		GIT_CONFIG_SYSTEM: string;
		PATH: string;
		DD_SOURCE: string;
		SANDBOXD_CONNECTIVITY_CHECK_ENABLED: string;
		GIT_TRACE2_PARENT_SID: string;
		FIGMA_MAKE_AGENT_ERROR_FEEDBACK_ENABLED: string;
		FIGMA_CLI_EVENT_SOCKET: string;
		NPM_CONFIG_USERCONFIG: string;
		npm_config_cache: string;
		OTEL_TRACES_EXPORT_INTERVAL: string;
		NODE: string;
		ENV: string;
		CONTROLLER_TOKEN: string;
		RUNFILES_DIR: string;
		AI_GATEWAY_BASE_URL: string;
		CLOUDFLARE_NODE_ID: string;
		DD_TAGS: string;
		CLOUDFLARE_DEPLOYMENT_ID: string;
		OTEL_EXPORTER_OTLP_ENDPOINT: string;
		npm_lifecycle_script: string;
		CLAUDE_DEFAULT_LABEL: string;
		PAYLOAD_CLI_JSON: string;
		CONTROLLER_HTTP_PORT: string;
		SANDBOXD_SNAPSHOT_STATE_ROOT: string;
		npm_config_node_gyp: string;
		DD_OTLP_CONFIG_TRACES_ENABLED: string;
		FIGMA_CLI_PROMPT_ID: string;
		FIGARO_DIAGNOSTIC_TRACE: string;
		ORIGIN_HOST: string;
		NODE_EXTRA_CA_CERTS: string;
		ANTHROPIC_AUTH_TOKEN: string;
		npm_package_version: string;
		npm_lifecycle_event: string;
		ALLOWED_HOSTS: string;
		DD_OTLP_CONFIG_RECEIVER_PROTOCOLS_HTTP_ENDPOINT: string;
		FIGMA_TELEMETRY_CONTEXT: string;
		npm_config_noproxy: string;
		FIGMA_FILE_ID: string;
		FIGARO_DEFAULT_LABEL: string;
		SANDBOX_DIR: string;
		FIGARO_VAULT_DIR: string;
		DD_TRACE_ENABLED: string;
		GOOGLE_CLOUD_PROJECT: string;
		npm_config_local_prefix: string;
		npm_package_name: string;
		SANDBOXD_LOCAL_API_URL: string;
		DD_SITE: string;
		_: string;
		SANDBOXD_MAX_LIFETIME_SECONDS: string;
		DD_LOGS_ENABLED: string;
		SANDBOXD_CHILD_GID: string;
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
