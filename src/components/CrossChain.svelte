<script>
    import { swapInfo } from '../stores.js'

    let dexFrom, dexTo
    $: {
        let itType = $swapInfo.crossTrade.itType
        if(itType){
            dexFrom = $swapInfo.fromChain.dexes.find(d => d.type == itType.from)
            dexTo = $swapInfo.toChain.dexes.find(d => d.type == itType.to)
        }        
    }
</script>

{#if dexFrom && dexTo}
    <div class="flex justify-between items-start relative">
        <div class="flex flex-col">
            <div class="flex justify-center z-10">
                <img src="{'/provider-logos/'+dexFrom.icon}" alt="{dexFrom.name}" width="32" height="32">
            </div>    
            <div class="text-white font-bold text-center">{dexFrom.name}</div>
        </div>
        <div class="absolute border-dashed border w-2/4" style="left: 2rem; top: 1rem;"></div>
        <div class="flex flex-col">
            <div class="flex justify-center z-10">
                <img src="/provider-logos/rubic.svg" alt="icon image" width="32" height="32">
            </div>
            <div class="text-white font-bold text-center">Rubic</div>
            <div class="text-gray-400 font-bold text-center">Smart Routing</div>
        </div>
        <div class="absolute border-dashed border w-2/4" style="right: 2rem; top: 1rem;"></div>
        <div class="flex flex-col">
            <div class="flex justify-center z-10">
                <img src="{'/provider-logos/'+dexTo.icon}" alt="{dexTo.name}" width="32" height="32">
            </div>
            <div class="text-white font-bold text-center">{dexTo.name}</div>
        </div>
    </div>
{:else}
    <div></div>
{/if}
