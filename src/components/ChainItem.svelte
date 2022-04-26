<script>
    import { selectChain, swapInfo } from '../stores.js'

    export let chain

    function handleSelectChain() {
        $selectChain.chain = chain.name
        if($selectChain.fromTo == 'from')
            $swapInfo.fromChain=chain.name
        else
            $swapInfo.toChain=chain.name
    }

</script>

<div class="chain-item px-2 py-2 rounded-lg" style="background: rgba(11, 11, 18, 0.5);" class:select-item={chain.name == $selectChain.chain} on:click="{handleSelectChain}">
    <div class="flex justify-center">
        <div class="p-2 rounded-full" style="background: rgba(255, 255, 255, 0.2);">
            <img src="{'/chain-logos/'+chain.name+'.png'}" alt="image" width="22" height="22">
        </div>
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