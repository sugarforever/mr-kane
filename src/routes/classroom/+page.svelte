<script lang="ts">
	import StudyWorkspace from '$lib/components/StudyWorkspace.svelte';
	let { data } = $props();
</script>

<StudyWorkspace {data} classroom />
