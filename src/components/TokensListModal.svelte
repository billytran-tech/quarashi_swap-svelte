<script>
    import { onMount } from 'svelte';
    import ChainItem from './ChainItem.svelte';
    import TokenItem from './TokenItem.svelte';
    import { chains } from '../constants/chains';
    import { isTokenLoading, tokens, selectChain, isFavoriteToken } from '../stores.js'
    import { getTokens, getTokensByAddress, getTokensByName, debounce } from '../common/utils';
    import { PAGE_SIZE } from '../constants/constant';

    onMount(() => {
        //document.getElementById("modal-trade-success").click()
		const list_tokens = document.getElementById('list_tokens')
        list_tokens.addEventListener('scroll', handleScroll)
	});

    async function handleScroll() {
        if($tokens.isEnd == true) return;
        
        if (list_tokens.offsetHeight + list_tokens.scrollTop >= list_tokens.scrollHeight) {  
            console.log('scrolled to bottom')
            let result = await getTokens($selectChain.chain.network, $tokens.page+1, PAGE_SIZE)
            let arr = result.results == undefined ? [] : result.results
            $tokens.tokens = [...$tokens.tokens, ...arr]
            $tokens.page = $tokens.page + 1
            $tokens.isEnd = result.next == null ? true : false            
        }
    }

    async function handleInputChange(e) {
        let keyword = e.target.value
        if(keyword.length == 0){
            $tokens.page = 0
            $tokens.isEnd = false
            let result = await getTokens($selectChain.chain.network, $tokens.page+1, PAGE_SIZE)
            $tokens.tokens = [...[], ...result.results]
            $tokens.page = $tokens.page + 1
            $tokens.isEnd = result.next == null ? true : false
        }else if(keyword.includes("0x") && keyword.length == 42){
            let result = await getTokensByAddress($selectChain.chain.network, keyword)
            $tokens.tokens = [...[], ...result.results]
            $tokens.page = 0
            $tokens.isEnd = false
        }else{
            let result = await getTokensByName($selectChain.chain.network, keyword)
            $tokens.tokens = [...[], ...result.results]
            $tokens.page = 0
            $tokens.isEnd = false
        }        
    }

    const debouncedUserInput = debounce(handleInputChange)

    async function handleFavorite(){
        $isFavoriteToken = $isFavoriteToken ? false : true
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
    }

    let _tokens = []
    $: _tokens = $tokens.tokens
</script>

<input type="checkbox" id="modal-tokenlist" class="modal-toggle">
<div class="modal">
    <div class="modal-box relative" style="max-width:600px; width:600px">
        <label for="modal-tokenlist" class="btn btn-sm btn-circle absolute right-2 top-2" id="btn_modal_token_list_close">✕</label>
        <h3 class="text-lg font-bold text-white">Tokens List</h3>
        <div class="flex items-center justify-between mt-5 gap-3">
            <div class="flex rounded-lg w-full search-input-group">
                <input type="text" class="px-4 py-2 w-full bg-transparent border-0 outline-0 text-white" on:input={debouncedUserInput} placeholder="Search name or paste address...">
                <button class="flex items-center px-4">
                    <svg class="w-5 h-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="color: rgb(201, 33, 205)">
                        <path d="M16.32 14.9l5.39 5.4a1 1 0 0 1-1.42 1.4l-5.38-5.38a8 8 0 1 1 1.41-1.41zM10 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
                    </svg>
                </button>
            </div>
            <button class="flex items-center rounded-lg" style="border: 1px solid #C921CD; padding: 8px" on:click="{handleFavorite}">
                {#if $isFavoriteToken}
                    <i class="fa-solid fa-arrow-left-long" style="color: #C921CD; font-size: 18px"></i>
                {:else}
                    <i class="fa-regular fa-star" style="color: #C921CD; font-size: 18px"></i>
                {/if}                
            </button>
        </div>
        <div class="flex gap-5 mt-5">
            <div class="w-2/5 rounded-lg" id="list_chains">
                <div class="flex flex-wrap justify-between gap-3 p-4">
                    {#each chains as chain}
                    <ChainItem {chain} />
                    {/each} 
                </div>
            </div>
            <div class="w-3/5 py-5 relative" id="list_tokens" style="overflow-y: auto; height: 390px">
                {#if _tokens.length > 0}
                    {#each _tokens as token, i}
                    <TokenItem {token} {i}/>
                    {/each}
                {:else}
                    <div class="text-gray-300 text-center">Nothings to show</div>
                {/if}
                <div class="text-center absolute" style="top: 50%; left: 50%; transform: translate(-50%, -50%); display: {$isTokenLoading ? 'block' : 'none'}">
                    <svg role="status" class="inline w-6 h-6 mr-2 text-gray-200 animate-spin dark:text-gray-600 fill-gray-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .search-input-group {
        background: rgba(255, 255, 255, 0.1);
    }

    #list_chains {
        background: rgba(255, 255, 255, 0.1);
    }
    
</style>