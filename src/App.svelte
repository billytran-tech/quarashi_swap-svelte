<script>
    import Header from './components/Header.svelte';
    import Footer from './components/Footer.svelte';
    import Alert from './components/Alert.svelte'
    import { Router, Route } from 'svelte-routing';
    import Home from './routes/Home.svelte';
    import MyTrades from './routes/MyTrades.svelte';
    import { rubicSDK, storeWalletProvider, tokens, swapInfo } from './stores';
    import { configuration } from './constants/rpc-providers';
    import { getTokens } from './common/utils';
  
    export let url = '';

    if(!$rubicSDK){
        initRubicSDK()
        //initConnectWallet()
    }

    initTokens()
    
    async function initRubicSDK() {
        // create SDK instance
        $rubicSDK = await RubicSDK.SDK.createSDK(configuration);
    }

    async function initConnectWallet() {
        if(window.ethereum.isConnected()){
            console.log(window.ethereum)
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            const chainId = await window.ethereum.request({ method: 'eth_chainId' });
            $storeWalletProvider = {
                address: accounts[0],
                chainId,
                core: window.ethereum
            }

            const walletProvider = $storeWalletProvider
            let updateConfiguration = {...configuration, walletProvider};
            await $rubicSDK.updateConfiguration(updateConfiguration);
        }
    }

    async function initTokens() {
        let result = await getTokens($swapInfo.fromChain.network, $tokens.page+1, 150)
        $tokens.tokens = result.results
        $tokens.page = $tokens.page + 1
        $tokens.isEnd = result.next == null ? true : false
    }
    
</script>

<Router url="{url}">
    <Alert />
    <div class="flex flex-col" style="min-height: 100vh;">
        <Header />
        <div class="flex flex-grow">
            <Route path="/"><Home /></Route>
            <Route path="/my-trades"><MyTrades /></Route>
        </div>
        <Footer />
    </div>
</Router>