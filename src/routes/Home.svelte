<script>
    import Swaps from '../components/Swaps.svelte';
    import MyTrades from '../components/MyTrades.svelte';
    import { menu } from '../stores.js';
        
</script>

{#if $menu == 'my-trades'}
    <MyTrades />
{:else}
    <Swaps />
{/if}

