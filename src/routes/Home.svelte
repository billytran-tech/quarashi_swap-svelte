<script>
    import { onMount } from 'svelte'
    import { menu } from '../stores.js'
    import TokensListModal from '../components/TokensListModal.svelte';

    let nets = [
        { id: 1, name: 'Ethereum' },
        { id: 2, name: 'Binance' },
        { id: 3, name: 'Polygon' },
        { id: 4, name: 'Near' },
        { id: 5, name: 'Aurora' },
        { id: 6, name: 'Avalanche' },
        { id: 7, name: 'Fantom' },
        { id: 8, name: 'Moonriver' },
        { id: 9, name: 'Harmony' },
        { id: 10, name: 'Solana' },
        { id: 11, name: 'Arbitrum' },
    ]

    //$menu='swaps'
    
</script>

<div class="flex flex-grow">
    <div class="flex flex-col w-full">
        <div class="card">
            <div class="card-body">
                <div class="flex justify-between">
                    <span class="text-white">Select tokens:</span>
                    <a href="#"><img src="/icon_slipppage_tolerance.png" alt="icon image" width="24" height="24"></a>
                </div>
                
                <div class="flex justify-between items-center mt-5 p-5 net-section rounded-xl">
                    <div class="flex items-center">
                        <a href="#"><img src="/net-logos/ethereum.png" alt="icon image" width="18" height="18"></a>
                        <span class="text-white ml-4">Ethereum</span>
                    </div>
                    <div class="rounded-full p-3" style="background: rgba(11, 11, 18, 0.8);">
                        <img src="/net_exchange.png" alt="icon image" width="24" height="24">
                    </div>
                    <div class="flex items-center">
                        <a href="#"><img src="/net-logos/ethereum.png" alt="icon image" width="18" height="18"></a>
                        <span class="text-white ml-4">Ethereum</span>
                    </div>
                </div>
                
                <div class="mt-10">
                    <div class="flex justify-between items-center">
                        <label for="modal-tokenlist" class="btn-secondary rounded-full px-4 py-2 select-token">Select Token</label>
                        <input type="number" placeholder="0.0" class="bg-transparent text-right text-2xl text-gray-500 border-0 outline-0">
                    </div>

                    <div class="flex items-center my-5">
                        <div class="custom-divider"></div>
                        <div class="rounded-full p-3" style="background: rgba(255, 255, 255, 0.1);">
                            <a href="#"><img src="/coin_exchange.png" alt="icon image"></a>
                        </div>
                        <div class="custom-divider"></div>
                    </div>

                    <div class="flex justify-between items-center">
                        <label for="modal-tokenlist" class="btn-secondary rounded-full px-4 py-2 select-token">Select Token</label>
                        <input type="number" placeholder="0.0" class="bg-transparent text-right text-2xl text-gray-500 border-0 outline-0" disabled>
                    </div>
                </div>

                <div class="btn-primary w-full rounded-full px-6 py-3 text-center mt-10"><a href="#" >Connect Wallet</a></div>

                <TokensListModal {nets} />                
                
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
    
    .select-token {
        cursor: pointer;
    }
</style>