<script>
    import { selectChain, swapInfo, menu, tokens, isFavoriteToken } from '../stores.js'
    import { getTokens } from '../common/utils';
    import { PAGE_SIZE } from '../constants/constant';

    export let chain

    async function handleSelectChain() {
        $selectChain.chain = chain
        if($selectChain.fromTo == 'from'){
            $swapInfo.fromChain=chain
        }else{
            $swapInfo.toChain=chain
        }

        if($isFavoriteToken){
            let json = localStorage.getItem('favorites')
            let favorites = []
            if(json) favorites = JSON.parse(json)
            $tokens.page = 0
            $tokens.isEnd = false
            let filters = favorites.filter((f) => f.blockchainNetwork == $selectChain.chain.network)
            $tokens.tokens = [...[], ...filters]
        }else{
            $tokens.page = 0
            $tokens.isEnd = false
            let result = await getTokens($selectChain.chain.network, $tokens.page+1, PAGE_SIZE)
            $tokens.tokens = [...[], ...result.results]
            $tokens.page = $tokens.page + 1
            $tokens.isEnd = result.next == null ? true : false
        }

        if($swapInfo.fromChain.id == $swapInfo.toChain.id){
            $menu = 'swaps'
        }else{
            $menu = 'multichain'
        }
    }

</script>

<div class="chain-item px-2 py-2 rounded-lg" style="background: rgba(11, 11, 18, 0.5); min-width: 5rem" class:select-item={chain.label == $selectChain.chain.label} on:click="{handleSelectChain}">
    <div class="flex justify-center">
        <img src="{'/chain-logos/'+chain.label+'.png'}" alt="image" width="30" height="30">
    </div>
    <div class="text-white text-xs font-light text-center">{chain.label}</div>
</div>

<style>
    .chain-item:hover {
        cursor: pointer;
    }
    .select-item {
        border: 2px solid #C921CD;
    }
</style>