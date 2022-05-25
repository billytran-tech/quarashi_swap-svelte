<script>
    import TokensListModal from '../components/TokensListModal.svelte';
    import TradeSuccessModal from '../components/TradeSuccessModal.svelte';
    import SelectChain from '../components/SelectChain.svelte';
    import TokenFrom from '../components/TokenFrom.svelte';
    import TokenTo from '../components/TokenTo.svelte';
    import DexList from '../components/DexList.svelte';
    import CrossChain from '../components/CrossChain.svelte';  
    import ButtonGroup from '../components/ButtonGroup.svelte';
    import { swapInfo, menu, tokens, storeWalletProvider } from '../stores.js';
    import { getTokens } from '../common/utils';
    
    async function switchFromTo(){
        let chain = $swapInfo.fromChain
        let token = $swapInfo.fromToken
        $swapInfo.fromChain = $swapInfo.toChain
        $swapInfo.fromToken = $swapInfo.toToken
        $swapInfo.fromAmount = 0
        $swapInfo.fromPrice = 0
        $swapInfo.toChain = chain
        $swapInfo.toToken = token
        $swapInfo.toAmount = 0
        $swapInfo.toPrice = 0
        $swapInfo.dexes = []
        $swapInfo.dex = null
        $swapInfo.crossTrade =null
        $swapInfo.status = 0

        $tokens.page = 0
        $tokens.isEnd = false
        let result = await getTokens($swapInfo.fromChain.network, $tokens.page+1, 150)
        $tokens.tokens = result.results
        $tokens.page = $tokens.page + 1
        $tokens.isEnd = result.next == null ? true : false
    }
    

    let isTransactionDetails = false
</script>

<div class="flex flex-grow">
    <div class="flex flex-col w-full">
        <div class="card">
            <div class="card-body">
                <div class="flex justify-between">
                    <span class="text-white">Select tokens:</span>
                    <a href="#"><img src="/icon_slipppage_tolerance.png" alt="icon image" width="24" height="24"></a>
                </div>
                
                <div class="grid grid-cols-3 mt-5 px-5 py-3 net-section rounded-xl">
                    <div class="flex items-center">
                        <SelectChain  chain={$swapInfo.fromChain}/>
                    </div>                    
                    <div class="flex justify-center">
                        <div class="rounded-full p-2" style="background: rgba(11, 11, 18, 0.8); width: 38px">
                            <img src="/net_exchange.png" alt="icon image" width="24" height="24">
                        </div>
                    </div>
                    <div class="flex items-center flex-row-reverse">
                        <SelectChain  chain={$swapInfo.toChain}/>
                    </div>                    
                </div>
                
                <div class="mt-10">
                    <TokenFrom />

                    <div class="flex items-center my-5">
                        <div class="custom-divider"></div>
                        <div class="rounded-full p-2" style="background: rgba(255, 255, 255, 0.1);">
                            <a href="#" on:click={switchFromTo}><img src="/coin_exchange.png" alt="icon image"></a>
                        </div>
                        <div class="custom-divider"></div>
                    </div>

                    <TokenTo />
                </div>

                {#if $menu == 'swaps'}
                    {#if $swapInfo.dex && $swapInfo.dexes.length > 0}
                        <div class="mt-10">                    
                            <DexList />                                        
                        </div>
                    {/if}
                {:else}
                    {#if $swapInfo.crossTrade}
                        <div class="mt-10">                    
                            <CrossChain />                                        
                        </div>
                    {/if}
                {/if}                

                <ButtonGroup />                
            </div>            
        </div>

        {#if $menu == 'swaps'}
            {#if $swapInfo.dex && $swapInfo.dexes.length > 0}
                {#if isTransactionDetails}
                    <div class="card" style="margin-top: 20px;">
                        <div class="card-body">
                            <div class="text-center" style="color: #C921CD; cursor: pointer" on:click="{() => isTransactionDetails = false}"><i class="fa-solid fa-angle-up"></i>&nbsp;&nbsp; Transaction details</div>
                            <div class="my-3" style="border-top: 1px solid #383636;"></div>
                            <div class="flex justify-between">
                                <span class="text-white">Minimum received</span>
                                <span class="text-white">{$swapInfo.dex.trade.toTokenAmountMin.tokenAmount.toFixed(5)} {$swapInfo.toToken.symbol}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-white">Price impact</span>
                                <span class="text-white">{$swapInfo.dex.trade.from.calculatePriceImpactPercent($swapInfo.dex.trade.to) < 0.01 ? '<0.01' : $swapInfo.dex.trade.from.calculatePriceImpactPercent($swapInfo.dex.trade.to)}%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-white">Slippage</span>
                                <span class="text-white">{$swapInfo.dex.trade.slippageTolerance*100}%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-white">Rate</span>
                                <span class="text-white">1 {$swapInfo.fromToken.symbol} = {($swapInfo.fromToken.usdPrice/$swapInfo.toToken.usdPrice).toFixed(5)} {$swapInfo.toToken.symbol}</span>
                            </div>
                            {#if $swapInfo.dex.trade.path}
                                <div class="my-3" style="border-top: 1px solid #383636;"></div>
                                <div class="flex justify-between">
                                    <span class="text-white">Route</span>
                                    <div>
                                        {#each $swapInfo.dex.trade.path as p, i}
                                            <span class="text-white">{p.symbol}
                                            {#if i != $swapInfo.dex.trade.path.length-1}
                                                <i class="fa-solid fa-angle-right" style="color: #C921CD;"></i>
                                            {/if}
                                            </span>
                                        {/each}
                                    </div>
                                </div>
                            {/if}
                        </div>
                    </div>
                {:else}
                    <div class="text-center mt-5" style="color: #C921CD; cursor: pointer" on:click="{() => isTransactionDetails = true}"><i class="fa-solid fa-angle-down"></i>&nbsp;&nbsp; Transaction details</div>
                {/if}
            {/if}
        {:else}
            {#if $swapInfo.crossTrade}
                {#if isTransactionDetails}
                    <div class="card" style="margin-top: 20px;">
                        <div class="card-body">
                            <div class="text-center" style="color: #C921CD; cursor: pointer" on:click="{() => isTransactionDetails = false}"><i class="fa-solid fa-angle-up"></i>&nbsp;&nbsp; Transaction details</div>
                            <div class="my-3" style="border-top: 1px solid #383636;"></div>
                            <div class="flex justify-between">
                                <span class="text-white">Network fee</span>
                                <span class="text-white">{$swapInfo.crossTrade.cryptoFeeToken._weiAmount.dividedBy(Math.pow(10, $swapInfo.crossTrade.cryptoFeeToken.decimals)).toNumber().toFixed(5)} {$swapInfo.crossTrade.cryptoFeeToken.symbol} ≈ ${($swapInfo.crossTrade.cryptoFeeToken._weiAmount.dividedBy(Math.pow(10, $swapInfo.crossTrade.cryptoFeeToken.decimals)).toNumber() * $swapInfo.crossTrade.cryptoFeeToken._price.toNumber()).toFixed(3)}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-white">Protocol fee</span>
                                <span class="text-white">0.3% ≈ {$swapInfo.crossTrade.transitFeeToken._weiAmount.dividedBy(Math.pow(10, $swapInfo.crossTrade.transitFeeToken.decimals)).toNumber().toFixed(5)} USDC</span>
                            </div>
                            <div class="my-3" style="border-top: 1px solid #383636;"></div>
                            <div class="flex justify-between">
                                <span class="text-white">Price impact in source network</span>
                                <span class="text-white">{$swapInfo.crossTrade.priceImpactData.priceImpactFrom < 0.01 || $swapInfo.crossTrade.priceImpactData.priceImpactFrom == null ? '<0.01' : $swapInfo.crossTrade.priceImpactData.priceImpactFrom}%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-white">Price impact in target network</span>
                                <span class="text-white">{$swapInfo.crossTrade.priceImpactData.priceImpactTo < 0.01 || $swapInfo.crossTrade.priceImpactData.priceImpactTo == null ? '<0.01' : $swapInfo.crossTrade.priceImpactData.priceImpactTo}%</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-white">Minimum received</span>
                                <span class="text-white">{$swapInfo.crossTrade.toTokenAmountMin.toFixed(5)} {$swapInfo.toToken.symbol}</span>
                            </div>
                            <div class="my-3" style="border-top: 1px solid #383636;"></div>
                            <div class="flex justify-between">
                                <span class="text-white">You will receive {$swapInfo.toChain.symbol} tokens at this address</span>
                                <span class="text-white">{$storeWalletProvider.address.substring(0, 5)+'...'+$storeWalletProvider.address.substring($storeWalletProvider.address.length-3)} <a href="{$swapInfo.toChain.scan_url + '/address/' + $storeWalletProvider.address}" target="_blank" style="color: #C921CD;"><i class="fa-solid fa-chart-simple"></i></a></span>
                            </div>
                        </div>
                    </div>
                {:else}
                    <div class="text-center mt-5" style="color: #C921CD; cursor: pointer" on:click="{() => isTransactionDetails = true}"><i class="fa-solid fa-angle-down"></i>&nbsp;&nbsp; Transaction details</div>
                {/if}
            {/if}
        {/if}                

        <TokensListModal />                
        <TradeSuccessModal />
    </div>
</div>

<style>
    .card {
        background: rgba(8, 8, 8, 0.8);
        margin:0 auto;
        min-width: 600px;
    }

    .net-section {
        background: rgba(255, 255, 255, 0.1);
    }

    .custom-divider {
        border-top: 1px dashed #bbb;
        margin: 0;
        width: 100%;
        height: 0;
    }

    input[type=number]::-webkit-inner-spin-button, 
        input[type=number]::-webkit-outer-spin-button { 
        -webkit-appearance: none; 
        margin: 0; 
    }    
</style>