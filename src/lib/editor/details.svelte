<script lang="ts">
  import { Input } from "@haze-ui/svelte";
  import { data } from "$lib/state/index.svelte";
  import CollapsibleSection from "./CollapsibleSection.svelte";
</script>

<CollapsibleSection title="Personal info" icon="i-majesticons:user-line" defaultOpen={true}>
  <div class="form-grid-2">
    <div class="form-span-2">
      <label for="name">Full name</label>
      <input
        id="name"
        type="text"
        bind:value={data.details.name}
        placeholder="Your full name"
        class="input"
      />
    </div>

    <div class="form-span-2">
      <label for="role">Role / title</label>
      <input
        id="role"
        type="text"
        bind:value={data.details.role}
        placeholder="e.g. Software Engineer"
        class="input"
      />
    </div>

    <div class="form-span-2">
      <label for="about">About</label>
      <input
        id="about"
        type="text"
        bind:value={data.details.about}
        placeholder="Short summary about yourself"
        class="input"
      />
    </div>

    <div>
      <label for="email">Email</label>
      <Input
        id="email"
        type="email"
        placeholder="you@example.com"
        iconL="i-line-md:email"
        bind:value={data.details.email}
      />
    </div>

    <div>
      <label for="phone">Phone</label>
      <Input
        id="phone"
        type="text"
        placeholder="+1 555 000 0000"
        iconL="i-line-md:phone"
        bind:value={data.details.phone}
      />
    </div>

    <div>
      <label for="location">Location</label>
      <Input
        id="location"
        type="text"
        placeholder="City, Country"
        iconL="i-tdesign:location-filled"
        bind:value={data.details.location}
      />
    </div>

    <div>
      <label for="website">Website</label>
      <Input
        id="website"
        type="url"
        placeholder="https://yoursite.com"
        iconL="i-lucide:globe"
        bind:value={data.details.website}
      />
    </div>

    <div>
      <label for="github">GitHub</label>
      <Input
        id="github"
        type="text"
        placeholder="username"
        iconL="i-mdi:github"
        bind:value={data.details.github}
      />
    </div>

    <div>
      <label for="linkedin">LinkedIn</label>
      <Input
        id="linkedin"
        type="text"
        placeholder="linkedin.com/in/username"
        iconL="i-mdi:linkedin"
        bind:value={data.details.linkedin}
      />
    </div>
  </div>
</CollapsibleSection>
