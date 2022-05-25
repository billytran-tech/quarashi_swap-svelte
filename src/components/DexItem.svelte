<script>
    import { swapInfo } from '../stores.js'

    export let dex

    async function handleChangeDex(){
        if(dex.trade){
            if(dex.type != $swapInfo.dex.type){
                $swapInfo.dex = dex
                $swapInfo.toAmount = $swapInfo.dex.amount
                $swapInfo.toPrice = $swapInfo.dex.price
                
                let isApprove = await $swapInfo.dex.trade.needApprove()
                if(isApprove) $swapInfo.status = 1
                else $swapInfo.status = 2

                console.log($swapInfo.dex)
            }
        }
    }

    let active = true
    $: active = dex.type == $swapInfo.dex.type ? true : false
</script>

<div class="rounded-xl text-gray-300 p-5 relative {active == true ? 'dex-active' : 'dex'}" on:click={handleChangeDex}>
    <div class="absolute shadow-lg rounded p-1" style="top: -10px; left: 30px; background: {active == true ? '#C921CD' : '#000000'};">Via {dex.name}</div>
    <div class="flex flex-col">
        {#if dex.trade}
            <div class="text-2xl mt-2">{dex.amount.toFixed(5)}</div>
            {#if dex.gasFeeInUsd > 0}
                <div>Est.gas fee ≈ ${dex.gasFeeInUsd.toFixed(2)}</div>
            {/if}
        {:else}
            <div class="text-2xl mt-2">Trading is not <br> available</div>
        {/if}
        
    </div>
</div>