<script>
    import { rubicSDK, selectChain, swapInfo, storeWalletProvider, storeChains } from '../stores.js'
    //import { chains } from '../chains';

    export let token

    function handleSelectToken() {
        if($selectChain.fromTo == 'from')
            $swapInfo.fromToken=token.symbol
        else
            $swapInfo.toToken=token.symbol

        document.getElementById("btn_modal_token_list_close").click();
    }

    async function getAmount() {
        let chain = $storeChains.filter(c => c.name === $selectChain.chain)[0]
        /*const web3Public = $rubicSDK.web3PublicService.getWeb3Public(chain.symbol)
        
        let balance = 0
        if(token.address=='')
            balance = await web3Public.getBalance($storeWalletProvider.address)
        else
            balance = await web3Public.getBalance($storeWalletProvider.address, token.address)*/
            console.log(chain.symbol)
        const cryptoPriceApi = $rubicSDK.cryptoPriceApi;
        let balance = await cryptoPriceApi.getErc20TokenPrice(token.address, chain.symbol);

        console.log(balance)
        return balance
    }

    let amount = 0
    $: {
        if(!$storeWalletProvider){
            amount = 0
        }else{
            amount = getAmount()
        }
    }
</script>

<div class="flex justify-between items-center gap-3 token-item p-1 rounded-lg" class:mt-5={token.id != 1} on:click="{handleSelectToken}">
    <div class="p-2 rounded-full" style="background: rgba(255, 255, 255, 0.2);">
        <img src="{'/token-logos/'+token.symbol+'.png'}" alt="icon image" width="24" height="24">
    </div>
    <div class="flex-col flex-grow text-white">
        <div class="text-sm font-medium">{token.symbol}</div>
        <div class="text-xs font-thin">{token.name}</div>
    </div>
    {#if amount > 0}
    <span class="text-white">{amount}</span>
    {/if}
    <img src="/star.png" alt="icon image" width="24" height="24">
</div>

<style>
    .token-item:hover {
        cursor: pointer;
        border: 1px solid #C921CD;
    }
</style>