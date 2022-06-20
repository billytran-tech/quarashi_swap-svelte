<script>
    import { Link } from 'svelte-routing';
    import ConnectWalletModal from './ConnectWalletModal.svelte';
    import { menu, storeWalletProvider, walletAddress, swapInfo, web3Modal, rubicSDK, selectChain } from '../stores.js'
    import { chains } from '../constants/chains';
    import { configuration } from '../constants/rpc-providers';
    import { NATIVE_TOKEN_ADDRESS } from '../constants/native-token-address';
    
    function onSwaps(e){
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

        e.target.blur()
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

    function onMyTrades(e) {
        $menu = 'my-trades'
        e.target.blur()
    }

    function handleLogout() {
        $storeWalletProvider = null
        $walletAddress = null
    }

    let provider;

    async function handleConnectWallet() {
        console.log("Opening a dialog", $web3Modal);
        try {
            provider = await $web3Modal.connect();
        } catch(e) {
            console.log("Could not get a wallet connection", e);
            return;
        }

        // Subscribe to accounts change
        provider.on("accountsChanged", (accounts) => {
            fetchAccountData();
        });

        // Subscribe to chainId change
        provider.on("chainChanged", (chainId) => {
            fetchAccountData();
        });

        // Subscribe to networkId change
        provider.on("networkChanged", (networkId) => {
            fetchAccountData();
        });

        await fetchAccountData();
    }

    async function fetchAccountData() {
        // Get a Web3 instance for the wallet
        const web3 = new Web3(provider);

        console.log("Web3 instance is", web3);

        // Get connected chain id from Ethereum node
        const chainId = await web3.eth.getChainId();
        // Load chain information over an HTTP API
        const chainData = evmChains.getChain(chainId);
        //document.querySelector("#network-name").textContent = chainData.name;

        // Get list of accounts of the connected wallet
        const accounts = await web3.eth.getAccounts();

        // MetaMask does not give you all accounts, only the selected account
        console.log("Got accounts", accounts);
        //selectedAccount = accounts[0];

        $storeWalletProvider = {
            //address: '0xea1471b81311faad662094dca6865c57203e9af0',
            address: accounts[0].toLowerCase(),
            chainId,
            core: web3
        }

        $walletAddress = accounts[0].toLowerCase()
        
        if($swapInfo.fromToken != null){
            let chain = $swapInfo.fromChain
            const web3Public = $rubicSDK.web3PublicService.getWeb3Public(chain.symbol)
            
            let bigNum
            if($swapInfo.fromToken.address == NATIVE_TOKEN_ADDRESS){
                bigNum = await web3Public.getBalance($walletAddress)
            }else{
                bigNum = await web3Public.getBalance($walletAddress, $swapInfo.fromToken.address)            
            }
            
            let balance = bigNum.dividedBy(Math.pow(10, $swapInfo.fromToken.decimals)).toNumber()
            $swapInfo.fromToken = {...$swapInfo.fromToken, balance: Number.isInteger(balance) ? balance : balance.toFixed(4)}
        }
        
        const walletProvider = $storeWalletProvider
        let updateConfiguration = {...configuration, walletProvider};
        await $rubicSDK.updateConfiguration(updateConfiguration);        
    }
</script>

<div class="navbar bg-transparent z-10 p-8" id="header">
    <div class="navbar-start">
        <img src="/logo.png" alt="icon image" width="24" height="24">
        <a href="#" class="normal-case text-xl text-white ml-4">QUARASHI</a>        
    </div>
    <div class="navbar-center hidden lg:flex">
        <div on:click={onSwaps} class="btn-primary rounded-full px-6 py-3 {$menu=='swaps' || $menu=='multichain' ? 'active' : ''}">Swaps</div>
        <!--<div on:click={onMultichain} class="btn-primary rounded-full px-6 py-3 ml-6 {$menu=='multichain' ? 'active' : ''}">Multi-Chain</div>-->
        <div on:click="{onMyTrades}" class="btn-primary rounded-full px-6 py-3 ml-6 {$menu=='my-trades' ? 'active' : ''}">My Trades</div>
    </div>
    <div class="navbar-end">
        <!--<div on:click="{() => $menu = 'my-trades'}" class="btn-primary rounded-full px-6 py-3 {$menu=='my-trades' ? 'active' : ''}">My Trades</div>-->
        {#if $walletAddress==null}
        <label for="modal-connect-wallet1" class="btn-secondary rounded-full text-center px-6 py-3 ml-6" on:click="{handleConnectWallet}">Connect Wallet</label>
        {:else}
        <div class="dropdown dropdown-end">
            <label tabindex="0" class="btn-secondary rounded-full px-6 py-3 ml-6">
                {$walletAddress.substring(0, 5)+'...'+$walletAddress.substring($walletAddress.length-3)}
            </label>
            <ul tabindex="0" class="menu menu-compact dropdown-content mt-3 p-2 shadow rounded-box w-52" style="background: #C921CD;">                
                <li><a on:click="{handleLogout}">Logout</a></li>
            </ul>
        </div>
        {/if}
        <!--<a href="#" class="ml-6"><img src="/setting.png" alt="icon image" width="24" height="24"></a>-->
        <div class="dropdown dropdown-end">
            <label tabindex="0" class="btn btn-ghost lg:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="rgb(255, 255, 255)"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
            </label>
            <ul tabindex="0" class="menu menu-compact dropdown-content mt-3 p-2 shadow rounded-box w-52" style="background: #C921CD;">
                <li><a href="#" on:click={onSwaps}>Swaps</a></li>
                <li><a href="#" on:click={onMyTrades}>My Trades</a></li>
            </ul>
        </div>        
    </div>
</div>

<ConnectWalletModal />

<style>
    .btn-primary {
        cursor: pointer;
    }
    .btn-secondary {
        cursor: pointer;
    }
    .dropdown-content li {
        color: white;
    }
</style>