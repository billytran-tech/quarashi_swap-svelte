<script>
    import DexItem from './DexItem.svelte';
    import { swapInfo } from '../stores.js'

    async function handleChangeDex(){
        if($swapInfo.dexes[0].trade){
            if($swapInfo.dexes[0].type != $swapInfo.dex.type){
                $swapInfo.dex = $swapInfo.dexes[0]
                $swapInfo.toAmount = $swapInfo.dex.amount
                $swapInfo.toPrice = $swapInfo.dex.price

                let isApprove = await $swapInfo.dex.trade.needApprove()
                if(isApprove) $swapInfo.status = 1
                else $swapInfo.status = 2

                console.log($swapInfo.dex)
            }
        }
    }

    let active = false    
    $: active = $swapInfo.dexes[0].type == $swapInfo.dex.type ? true : false
</script>

<div class="rounded-xl text-gray-300 p-5 relative {active == true ? 'dex-active' : 'dex'}" on:click={handleChangeDex}>
    <div class="absolute p-1 shadow-lg rounded" style="top: -10px; left: 30px; background: {active == true ? '#C921CD' : '#000000'};">Via {$swapInfo.dexes[0].name}</div>
    <div class="absolute rounded-full p-2 shadow-lg" style="width: 30px; height: 30px; top: -10px; right: -10px; background: {active == true ? '#C921CD' : '#262526'};">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 3.85377L2.65072 11H13.5867L15.375 3.85377L11.8672 6.02358L8.13018 1L4.75997 6.02358L1 3.85377Z" stroke="{active == true ? '#ffffff' : '#C921CD'}" stroke-linecap="round" stroke-linejoin="round"></path>
            <line x1="2.75" y1="8" x2="13.625" y2="8" stroke="{active == true ? '#ffffff' : '#C921CD'}" stroke-linecap="round" stroke-linejoin="round"></line>
          </svg>
    </div>
    {#if $swapInfo.dexes[0].trade}
        <div class="grid grid-cols-2 gap-3">
            <div class="flex items-center">
                <span class="text-2xl">{$swapInfo.dexes[0].amount.toFixed(5)}</span>
            </div>
            <div class="flex flex-col">
                <div class="text-right">${$swapInfo.dexes[0].price.toFixed(2)}</div>
                {#if $swapInfo.dexes[0].gasFeeInEth > 0}
                <div class="text-right mt-4">Est.gas fee {$swapInfo.dexes[0].gasFeeInEth.toFixed(5)}ETH ≈ ${$swapInfo.dexes[0].gasFeeInUsd.toFixed(2)}</div>
                {/if}                
            </div>
        </div>
    {:else}
        <div>
            Trading is not available
        </div>
    {/if}
</div>

<div class="grid grid-cols-2 gap-4 mt-5">
    {#each $swapInfo.dexes as dex, i}
        {#if i > 0}
            <DexItem dex={dex} />
        {/if}
    {/each}
</div>

<style>
    
</style>