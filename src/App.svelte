<script>
    import Header from './components/Header.svelte';
    import Footer from './components/Footer.svelte';
    import { Router, Route } from 'svelte-routing';
    import Home from './routes/Home.svelte';
    import MyTrades from './routes/MyTrades.svelte';
    import { rubicSDK } from './stores';
    import { configuration } from './rpc-providers';
  
    export let url = '';

    if(!$rubicSDK){
        initRubicSDK()
    }

    async function initRubicSDK() {
        // create SDK instance
        $rubicSDK = await RubicSDK.SDK.createSDK(configuration);
        console.log($rubicSDK)
        /*const cryptoPriceApi = $rubicSDK.cryptoPriceApi;
        const tokenUSDPrice = await cryptoPriceApi.getErc20TokenPrice({address:'0xdAC17F958D2ee523a2206206994597C13D831ec7', blockchain:'ETH'});
        console.log(tokenUSDPrice)
        const nativeCoinUSDPrice = await cryptoPriceApi.getNativeCoinPrice('ETH');
        console.log(nativeCoinUSDPrice)*/
        //console.log(Math.pow(10, 0));        
    }

    
    
</script>

<Router url="{url}">
    <div class="flex flex-col" style="min-height: 100vh;">
        <Header />
        <div class="flex flex-grow">
            <Route path="/"><Home /></Route>
            <Route path="/my-trades"><MyTrades /></Route>
        </div>
        <Footer />
    </div>
</Router>