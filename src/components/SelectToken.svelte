<script>
    import { swapInfo } from '../stores.js'
    import { getTrades } from '../common/utils';
    
    export let token;
    export let fromTo;

    function handleCancelToken() {
        if(fromTo == 'from')
            $swapInfo.fromToken=null
        else
            $swapInfo.toToken=null

        getTrades()
    }
</script>

<div class="flex items-center gap-2 select-token rounded-full px-4 py-2 select-token">
    <img src="{'/token-logos/'+token.symbol+'.png'}" alt="icon image" width="20" height="20">
    <span>{token.symbol}</span>
    <div class="flex items-center justify-center cancel-token p-1" on:click="{handleCancelToken}"><span>✕</span></div>
</div>

<style>
    .cancel-token {
        color: white;
        background-color: #C921CD;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        font-size: 10px;
        font-weight: bold;
    }

    .cancel-token:hover {
        border: 1px solid white;
        cursor: pointer;
    }
</style>