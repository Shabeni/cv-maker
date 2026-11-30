<script lang="ts">
  import { data } from "$lib/state/index.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
  import Field from "./field.svelte";
</script>

<CollapsibleSection title="Personal Info" icon="id-card" defaultOpen={true}>
  <div class="ed-grid">
    <Field id="name" label="Full name" placeholder="Your full name" bind:value={data.details.name} />
    <Field id="role" label="Role / title" placeholder="e.g. Software Engineer" bind:value={data.details.role} />

    <Field id="email" label="Email address" type="email" placeholder="you@example.com" icon="mail-lg" bind:value={data.details.email} />
    <Field id="phone" label="Phone" placeholder="+1 555 000 0000" icon="phone-lg" bind:value={data.details.phone} />

    <Field id="location" label="Location" placeholder="City, Country" icon="pin-lg" bind:value={data.details.location} />
    <Field id="website" label="Website" type="url" placeholder="https://yoursite.com" icon="globe-lg" bind:value={data.details.website} />

    <Field id="github" label="GitHub" placeholder="username" icon="card-lg" bind:value={data.details.github} />
    <Field id="linkedin" label="LinkedIn" placeholder="linkedin.com/in/username" icon="link-lg" bind:value={data.details.linkedin} />
  </div>
</CollapsibleSection>
