<script>
    import { storeWalletProvider, rubicSDK, alert } from '../stores.js'
    import { configuration } from '../constants/rpc-providers';

    export let wallet

    let imageSrc='/wallet-logos/'+wallet.logo

    async function connectWallet(wallet) {
        if (typeof window.ethereum === 'undefined') {
            $alert = 'Metamask is not installed'
            document.getElementById("btn_modal_connect_wallet_close").click();
            return;
        }

        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        $storeWalletProvider = {
            address: accounts[0],
            chainId,
            core: window.ethereum
        }

        const walletProvider = $storeWalletProvider
        let updateConfiguration = {...configuration, walletProvider};
        await $rubicSDK.updateConfiguration(updateConfiguration);
        
        document.getElementById("btn_modal_connect_wallet_close").click();
        
    }
</script>

<div class="flex justify-between items-center wallet-item mt-5" on:click={() => connectWallet(wallet)}>
    <span class="active">{wallet.name}</span>
    <img src="{imageSrc}" alt="icon image" width="24" height="24">
</div>

<style>
    .wallet-item {
        border: 1px solid #C921CD;
        border-radius: 10px;
        padding: 15px;
        cursor: pointer;
    }
</style>