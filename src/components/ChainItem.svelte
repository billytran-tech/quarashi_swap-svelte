<script>
    import { selectChain, swapInfo, menu } from '../stores.js'

    export let chain

    function handleSelectChain() {
        $selectChain.chain = chain
        if($selectChain.fromTo == 'from'){
            $swapInfo.fromChain=chain
        }else{
            $swapInfo.toChain=chain
        }

        if($swapInfo.fromChain.id == $swapInfo.toChain.id){
            $menu = 'swaps'
        }else{
            $menu = 'multichain'
        }
    }

</script>

<div class="chain-item px-2 py-2 rounded-lg" style="background: rgba(11, 11, 18, 0.5);" class:select-item={chain.name == $selectChain.chain.name} on:click="{handleSelectChain}">
    <div class="flex justify-center">
        <img src="{'/chain-logos/'+chain.name+'.png'}" alt="image" width="30" height="30">
    </div>
    <div class="text-white text-xs font-light text-center">{chain.name}</div>
</div>

<style>
    .chain-item:hover {
        cursor: pointer;
    }
    .select-item {
        border: 2px solid #C921CD;
    }
</style>