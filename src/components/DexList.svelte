<script>
    import DexItem from './DexItem.svelte';
    import { swapInfo } from '../stores.js'

    let dexes
    let active = false
    $: dexes = $swapInfo.fromChain.dexes
    $: active = dexes[0].type == $swapInfo.dex.type ? true : false
</script>

<div class="rounded-xl text-gray-300 p-5 relative {active == true ? 'dex-active' : 'dex'}" on:click="{ () => $swapInfo.dex = dexes[0] }">
    <div class="absolute p-1 shadow-lg rounded" style="top: -10px; left: 30px; background: {active == true ? '#C921CD' : '#000000'};">Via {dexes[0].name}</div>
    <div class="absolute rounded-full p-2 shadow-lg" style="width: 30px; height: 30px; top: -10px; right: -10px; background: {active == true ? '#C921CD' : '#262526'};">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 3.85377L2.65072 11H13.5867L15.375 3.85377L11.8672 6.02358L8.13018 1L4.75997 6.02358L1 3.85377Z" stroke="{active == true ? '#ffffff' : '#C921CD'}" stroke-linecap="round" stroke-linejoin="round"></path>
            <line x1="2.75" y1="8" x2="13.625" y2="8" stroke="{active == true ? '#ffffff' : '#C921CD'}" stroke-linecap="round" stroke-linejoin="round"></line>
          </svg>
    </div>
    <div class="grid grid-cols-2 gap-3">
        <div class="flex items-center">
            <span class="text-2xl">0.000025648</span>
        </div>
        <div class="flex flex-col">
            <div class="text-right">$0.00</div>
            <div class="text-right mt-4">Est.gas fee 0.00612ETH ≈ $18.14</div>
        </div>
    </div>
</div>

<div class="grid grid-cols-2 gap-4 mt-5">
    {#each dexes as dex, i}
        {#if i > 0}
            <DexItem dex={dex} />
        {/if}
    {/each}
</div>

<style>
    
</style>