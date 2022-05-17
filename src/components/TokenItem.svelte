<script>
    import { rubicSDK, selectChain, swapInfo, storeWalletProvider, menu } from '../stores.js'
    import { NATIVE_TOKEN_ADDRESS } from '../constants/native-token-address';
    import { getTrades, getCrossTrade } from '../common/utils';

    export let token
    export let i

    async function handleSelectToken() {
        let price = await getPrice(token)
        token = {...token, price};
        
        if($selectChain.fromTo == 'from')
            $swapInfo.fromToken=token
        else
            $swapInfo.toToken=token

        if($menu == 'swaps') getTrades()
        else getCrossTrade()

        document.getElementById("btn_modal_token_list_close").click();
    }

    async function getPrice(_token){
        const cryptoPriceApi = $rubicSDK.cryptoPriceApi;
        let chain = $selectChain.chain
        let price
        if(_token.address == NATIVE_TOKEN_ADDRESS){
            price = await cryptoPriceApi.getNativeCoinPrice(chain.symbol);
        }else{
            price = await cryptoPriceApi.getErc20TokenPrice({ address: _token.address, blockchain: chain.symbol });
        }
        
        return price.toNumber() == NaN ? 0 : price.toNumber()
    }

    async function getBalance(_token) {
        let chain = $selectChain.chain
        const web3Public = $rubicSDK.web3PublicService.getWeb3Public(chain.symbol)
        
        let bigNum
        if(_token.address == NATIVE_TOKEN_ADDRESS){
            bigNum = await web3Public.getBalance($storeWalletProvider.address)              
        }else{
            bigNum = await web3Public.getBalance($storeWalletProvider.address, _token.address)            
        }
        
        let balance = bigNum.dividedBy(Math.pow(10, _token.decimals)).toNumber()
        token = {..._token, balance: Number.isInteger(balance) ? balance : balance.toFixed(4)}
    }
    
    $: {
        if($storeWalletProvider){
            if(!token.hasOwnProperty('balance')) getBalance(token)
        }
    }
</script>

<div class="flex justify-between items-center gap-3 token-item p-2 rounded-lg" class:mt-5={i != 0} on:click="{handleSelectToken}">
    <!--<img src="{'https://api.rubic.exchange/assets/'+token.chain+'/'+token.address+'/logo.png'}" alt="{token.symbol}" width="32" height="32">-->
    <img src="{token.image}" alt="{token.symbol}" width="32" height="32">
    <div class="flex-col flex-grow text-white">
        <div class="text-sm font-medium">{token.symbol}</div>
        <div class="text-xs font-thin">{token.name}</div>
    </div>
    {#if token.hasOwnProperty('balance') && token.balance > 0}
    <span class="text-white">{token.balance}</span>
    {/if}
    <img src="/star.png" alt="icon image" width="24" height="24">
</div>

<style>
    .token-item:hover {
        cursor: pointer;
        border: 1px solid #C921CD;
    }
</style>