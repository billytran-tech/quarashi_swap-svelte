<script>
    import { selectChain, swapInfo, storeChains } from '../stores.js'
    //import { chains } from '../chains';
    import SelectToken from './SelectToken.svelte'

    function handleSelectToken(){
        $selectChain.fromTo='to'
        $selectChain.chain=$swapInfo.fromChain
    }

    $: toChain = $storeChains.filter(c => c.name == $swapInfo.toChain)[0]
    $: token = toChain.tokens.filter(t => t.symbol == $swapInfo.toToken).length>0 ? toChain.tokens.filter(t => t.symbol == $swapInfo.toToken)[0] : null

    const fromTo='to'
</script>

<div class="flex justify-between items-center">
    {#if $swapInfo.toToken == ''}
    <label for="modal-tokenlist" on:click="{handleSelectToken}" class="btn-secondary rounded-full px-4 py-2">Select Token</label>
    {:else}
    <SelectToken {token} {fromTo}/>
    {/if}
    <input type="number" placeholder="0.0" class="bg-transparent text-right text-2xl text-gray-500 border-0 outline-0" disabled>
</div>