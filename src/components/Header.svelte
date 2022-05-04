<script>
    import { Link } from 'svelte-routing';
    import ConnectWalletModal from './ConnectWalletModal.svelte';
    import { menu, storeWalletProvider, swapInfo } from '../stores.js'
    import { chains } from '../constants/chains';
    
    function onSwaps(){
        $menu='swaps'
        $swapInfo.fromChain = chains[0]
        $swapInfo.fromToken = null
        $swapInfo. fromAmount = 0
        $swapInfo.fromPrice = 0
        $swapInfo.toChain = chains[0]
        $swapInfo.toToken = null
        $swapInfo.toAmount = 0
        $swapInfo.toPrice = 0
        $swapInfo.dexes = []
        $swapInfo.dex = null
        $swapInfo.crossTrade =null
        $swapInfo.status = 0
    }

    function onMultichain(){
        $menu='multichain'
        $swapInfo.fromChain = chains[0]
        $swapInfo.fromToken = null
        $swapInfo. fromAmount = 0
        $swapInfo.fromPrice = 0
        $swapInfo.toChain = chains[1]
        $swapInfo.toToken = null
        $swapInfo.toAmount = 0
        $swapInfo.toPrice = 0
        $swapInfo.dexes = []
        $swapInfo.dex = null
        $swapInfo.crossTrade =null
        $swapInfo.status = 0
    }

    function handleLogout() {
        $storeWalletProvider = null
    }
</script>

<div class="navbar bg-transparent z-10 p-8">
    <div class="navbar-start">
        <img src="/logo.png" alt="icon image" width="24" height="24">
        <a href="/" class="normal-case text-xl text-white ml-4">QUARASHI</a>        
    </div>
    <div class="navbar-center hidden lg:flex">
        <Link to="/" on:click={onSwaps} class="btn-primary rounded-full px-6 py-3 {$menu=='swaps' ? 'active' : ''}">Swaps</Link>
        <Link to="/" on:click={onMultichain} class="btn-primary rounded-full px-6 py-3 ml-6 {$menu=='multichain' ? 'active' : ''}">Multi-Chain</Link>
    </div>
    <div class="navbar-end">
        <!--<Link to="/my-trades" class="btn-primary rounded-full px-6 py-3 {$menu=='my-trades' ? 'active' : ''}">My Trades</Link>-->
        {#if $storeWalletProvider==null}
        <label for="modal-connect-wallet" class="btn-secondary rounded-full px-6 py-3 ml-6">Connect Wallet</label>
        {:else}
        <div class="dropdown dropdown-end">
            <label tabindex="0" class="btn-secondary rounded-full px-6 py-3 ml-6">
                {$storeWalletProvider.address.substring(0, 5)+'...'+$storeWalletProvider.address.substring($storeWalletProvider.address.length-3)}
            </label>
            <ul tabindex="0" class="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                <li><a on:click="{handleLogout}">Logout</a></li>
            </ul>
        </div>
        {/if}
        <a href="#" class="ml-6"><img src="/setting.png" alt="icon image" width="24" height="24"></a>
        <div class="dropdown dropdown-end">
            <label tabindex="0" class="btn btn-ghost lg:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="rgb(255, 255, 255)"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
            </label>
            <ul tabindex="0" class="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                <li><a>Item 1</a></li>
                <li><a>Item 3</a></li>
            </ul>
        </div>        
    </div>
</div>

<ConnectWalletModal />

<style>
    .btn-secondary {
        cursor: pointer;
    }
</style>