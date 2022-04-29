<script>
    import { selectChain, swapInfo, rubicSDK } from '../stores.js'
    import SelectToken from './SelectToken.svelte'
    import { TRADE_TYPE } from '../constants/trade-type'

    function handleSelectToken(){
        $selectChain.fromTo='to'
        $selectChain.chain=$swapInfo.fromChain
    }

    async function getTrades(){
        const blockchain = $swapInfo.fromChain.symbol
        const trades = await $rubicSDK.instantTrades.calculateTrade(
            {
                blockchain,
                address: $swapInfo.fromToken.address
            },
            $swapInfo.fromAmount,
            $swapInfo.toToken.address
        );
        
        trades.forEach(trade => {
            console.log(trade.type);
        });
    }
    
    $: {
        if($swapInfo.fromToken != null && $swapInfo.toToken != null){
            getTrades()
        }
    }

</script>

<div class="flex justify-between items-center">
    {#if $swapInfo.toToken == null}
    <label for="modal-tokenlist" on:click="{handleSelectToken}" class="btn-secondary rounded-full px-4 py-2">Select Token</label>
    {:else}
    <SelectToken token={$swapInfo.toToken} fromTo="to"/>
    {/if}
    <input type="number" placeholder="0.0" value="0.0364689" class="bg-transparent text-right text-2xl text-gray-300 border-0 outline-0" disabled>
</div>

<div class="flex justify-between items-center p-2">
    <div class="text-gray-200">Trade Via <span>Sushiswap</span></div>
    <div class="text-gray-200">$0.0083</div>
</div>

