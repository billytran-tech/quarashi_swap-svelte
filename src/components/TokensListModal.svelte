<script>
    import ChainItem from './ChainItem.svelte';
    import TokenItem from './TokenItem.svelte';
    //import { chains } from '../chains';
    import { storeChains, selectChain } from '../stores.js'

    $: chain = $storeChains.filter(c => c.name === $selectChain.chain)[0]

</script>

<input type="checkbox" id="modal-tokenlist" class="modal-toggle">
<div class="modal">
    <div class="modal-box relative" style="max-width:600px; width:600px">
        <label for="modal-tokenlist" class="btn btn-sm btn-circle absolute right-2 top-2" id="btn_modal_token_list_close">✕</label>
        <h3 class="text-lg font-bold text-white">Tokens List</h3>
        <div class="flex items-center justify-center mt-5">
            <div class="flex rounded-lg w-full search-input-group">
                <input type="text" class="px-4 py-2 w-full bg-transparent border-0 outline-0 text-white" placeholder="Search name or paste address...">
                <button class="flex items-center px-4">
                    <svg class="w-5 h-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="color: rgb(201, 33, 205)">
                        <path d="M16.32 14.9l5.39 5.4a1 1 0 0 1-1.42 1.4l-5.38-5.38a8 8 0 1 1 1.41-1.41zM10 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
                    </svg>
                </button>
            </div>
        </div>
        <div class="flex gap-5 mt-5">
            <div class="list-chains w-2/5 rounded-lg">
                <div class="grid grid-cols-2 gap-3 p-4">
                    {#each $storeChains as chain}
                    <ChainItem {chain} />
                    {/each} 
                </div>
            </div>
            <div class="w-3/5 py-5 list-coins">
                {#each chain.tokens as token}
                <TokenItem {token} />
                {/each}
            </div>
        </div>
    </div>
</div>

<style>
    .search-input-group {
        background: rgba(255, 255, 255, 0.1);
    }

    .list-chains {
        background: rgba(255, 255, 255, 0.1);
    }

</style>