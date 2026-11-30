<script lang="ts">
  import { figIcons, type FigIconName } from "./figicons";

  interface Props {
    name: FigIconName;
    /** Multiplies the asset's native width/height from the Figma frame. */
    scale?: number;
    class?: string;
  }

  let { name, scale = 1, class: className = "" }: Props = $props();

  const icon = $derived(figIcons[name]);
</script>

<!-- Asset is painted through a mask in `currentColor`, so one SVG serves both themes. -->
<span
  class="fi {className}"
  aria-hidden="true"
  style="--fi: url(/assets/{icon[0]}); width: {icon[1] * scale}px; height: {icon[2] * scale}px;"
></span>
