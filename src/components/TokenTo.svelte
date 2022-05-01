<script>
    import { selectChain, swapInfo, rubicSDK } from '../stores.js'
    import SelectToken from './SelectToken.svelte'
    import { TRADE_TYPE } from '../constants/trade-type'

    function handleSelectToken(){
        $selectChain.fromTo='to'
        $selectChain.chain=$swapInfo.fromChain
    }

</script>

<div class="flex justify-between items-center">
    {#if $swapInfo.toToken == null}
    <label for="modal-tokenlist" on:click="{handleSelectToken}" class="btn-secondary rounded-full px-4 py-2">Select Token</label>
    {:else}
    <SelectToken token={$swapInfo.toToken} fromTo="to"/>
    {/if}
    <input type="number" placeholder="" value="{$swapInfo.dex ? $swapInfo.dex.amount.toFixed(5) : ''}" class="bg-transparent text-right text-2xl text-gray-300 border-0 outline-0" disabled>
</div>

<div class="flex justify-between items-center p-2">
    {#if $swapInfo.dex}
    <div class="text-gray-200">Trade Via <span>{$swapInfo.dex.name}</span></div>
    <div class="text-gray-200">${$swapInfo.dex.price.toFixed(2)}</div>
    {:else}
    <div></div>
    {/if}    
</div>

