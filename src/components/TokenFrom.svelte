<script>
    import { selectChain, swapInfo, storeChains } from '../stores.js'
    //import { chains } from '../chains';
    import SelectToken from './SelectToken.svelte'

    function handleSelectToken(){
        $selectChain.fromTo='from'
        $selectChain.chain=$swapInfo.fromChain
    }

    $: fromChain = $storeChains.filter(c => c.name == $swapInfo.fromChain)[0]
    $: token = fromChain.tokens.filter(t => t.symbol == $swapInfo.fromToken).length>0 ? fromChain.tokens.filter(t => t.symbol == $swapInfo.fromToken)[0] : null

    const fromTo='from'
    let amount
    
</script>

<div class="flex justify-between items-center">
    {#if $swapInfo.fromToken == ''}
    <label for="modal-tokenlist" on:click="{handleSelectToken}" class="btn-secondary rounded-full px-4 py-2">Select Token</label>
    {:else}
    <SelectToken {token} {fromTo}/>
    {/if}
    <input type="number" placeholder="0.0" bind:value={amount} class="bg-transparent text-right text-2xl text-gray-500 border-0 outline-0">
</div>
<div class="flex justify-between items-center p-2">
    <div class="text-gray-400">You have <span>40</span>&nbsp;&nbsp;<span style="color:#C921CD">MAX</span></div><!--<div></div>-->
    <div class="text-gray-400">$12.3</div>
</div>