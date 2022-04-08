<script>
    import NetItem from '../components/NetItem.svelte';

    export let nets = []
</script>

<input type="checkbox" id="modal-tokenlist" class="modal-toggle">
<div class="modal">
    <div class="modal-box relative">
        <label for="modal-tokenlist" class="btn btn-sm btn-circle absolute right-2 top-2">✕</label>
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
        <div class="grid grid-cols-2 gap-5 mt-5">
            <div class="list-nets rounded-lg">
                <div class="grid grid-cols-2 gap-3 p-5">
                    {#each nets as net}
                    <NetItem {net} />
                    {/each} 
                </div>
            </div>
            <div class="py-5 list-coins">
                <div class="flex justify-between items-center gap-2">
                    <div class="p-2 rounded-full" style="background: rgba(255, 255, 255, 0.2);">
                        <img src="/net_exchange.png" alt="icon image" width="24" height="24">
                    </div>
                    <div class="flex-col flex-grow text-white">
                        <div class="text-sm font-medium">RBC</div>
                        <div class="text-xs font-thin">Rubic</div>
                    </div>
                    <img src="/star.png" alt="icon image" width="24" height="24">
                </div>
            </div>
            </div>
    </div>
</div>

<style>
    .modal .modal-box {
        background: rgba(11, 11, 18, 0.9);
    }

    .search-input-group {
        background: rgba(255, 255, 255, 0.1);
    }

    .list-nets {
        background: rgba(255, 255, 255, 0.1);
    }
</style>