<script>
    import WalletItem from './WalletItem.svelte';

    let wallets = [
        { id: 1, name: 'MetaMask', logo: 'metamask.png' },
        { id: 2, name: 'Coinbase Wallet', logo: 'coinbase.png' },
        { id: 3, name: 'Wallet Connect', logo: 'wallet.png' },
        /*{ id: 4, name: 'Phantom', logo: 'phantom.png'  },
        { id: 5, name: 'Solflare', logo: 'solflare.png' },
        { id: 6, name: 'Near', logo: 'near.png' }*/
    ]

    
</script>

<input type="checkbox" id="modal-connect-wallet" class="modal-toggle">
<div class="modal">
    <div class="modal-box relative">
        <label for="modal-connect-wallet" class="btn btn-sm btn-circle absolute right-2 top-2" id="btn_modal_connect_wallet_close">✕</label>
        <h3 class="text-lg font-bold text-white">Connect Wallet</h3>
        <div class="flex flex-col mt-5">
            {#each wallets as wallet}
                <WalletItem {wallet} />
            {/each}            
        </div>        
    </div>
</div>
