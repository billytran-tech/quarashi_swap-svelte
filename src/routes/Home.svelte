<script>
    import TokensListModal from '../components/TokensListModal.svelte';
    import TradeSuccessModal from '../components/TradeSuccessModal.svelte';
    import SelectChain from '../components/SelectChain.svelte';
    import TokenFrom from '../components/TokenFrom.svelte';
    import TokenTo from '../components/TokenTo.svelte';
    import DexList from '../components/DexList.svelte';
    import CrossChain from '../components/CrossChain.svelte';  
    import ButtonGroup from '../components/ButtonGroup.svelte';
    import { swapInfo, menu, tokens } from '../stores.js';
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
                <TokensListModal />                
                <TradeSuccessModal />
            </div>
        </div>
    </div>
</div>

<style>
    .card {
        background: rgba(11, 11, 18, 0.7);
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