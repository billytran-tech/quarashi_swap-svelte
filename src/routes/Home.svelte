<script>
    import TokensListModal from '../components/TokensListModal.svelte';
    import SelectChain from '../components/SelectChain.svelte';
    import TokenFrom from '../components/TokenFrom.svelte';
    import TokenTo from '../components/TokenTo.svelte';
    import { swapInfo, storeChains } from '../stores.js'
    //import { chains } from '../chains';

    $: fromChain = $storeChains.filter(c => c.name == $swapInfo.fromChain)[0] 
    $: toChain = $storeChains.filter(c => c.name == $swapInfo.toChain)[0] 
</script>

<div class="flex flex-grow">
    <div class="flex flex-col w-full">
        <div class="card">
            <div class="card-body">
                <div class="flex justify-between">
                    <span class="text-white">Select tokens:</span>
                    <a href="#"><img src="/icon_slipppage_tolerance.png" alt="icon image" width="24" height="24"></a>
                </div>
                
                <div class="flex justify-between items-center mt-5 px-5 py-3 net-section rounded-xl">
                    <SelectChain  chain={fromChain}/>
                    <div class="rounded-full p-3" style="background: rgba(11, 11, 18, 0.8);">
                        <img src="/net_exchange.png" alt="icon image" width="24" height="24">
                    </div>
                    <SelectChain  chain={toChain}/>
                </div>
                
                <div class="mt-10">
                    <TokenFrom />

                    <div class="flex items-center my-5">
                        <div class="custom-divider"></div>
                        <div class="rounded-full p-3" style="background: rgba(255, 255, 255, 0.1);">
                            <a href="#"><img src="/coin_exchange.png" alt="icon image"></a>
                        </div>
                        <div class="custom-divider"></div>
                    </div>

                    <TokenTo />
                </div>

                <div class="btn-primary w-full rounded-full px-6 py-3 text-center mt-10"><a href="#" >Connect Wallet</a></div>

                <TokensListModal />                
                
            </div>
        </div>
    </div>
</div>

<style>
    .card {
        background-color: #0B0B12;
        background: rgba(11, 11, 18, 0.6);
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