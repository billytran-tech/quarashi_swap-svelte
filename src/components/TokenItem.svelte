<script>
    import {
        rubicSDK,
        selectChain,
        swapInfo,
        storeWalletProvider,
        walletAddress,
        menu,
    } from "../stores.js";
    import { NATIVE_TOKEN_ADDRESS } from "../constants/native-token-address";
    import { getTrades, getCrossTrade } from "../common/utils";

    export let token;
    export let i;

    if ($storeWalletProvider && $walletAddress) {
        getBalance(token);
    }

    async function handleSelectToken() {
        if ($selectChain.fromTo == "from") {
            $swapInfo.fromChain = $selectChain.chain;
            $swapInfo.fromToken = token;
        } else {
            $swapInfo.toChain = $selectChain.chain;
            $swapInfo.toToken = token;
        }

        if ($menu == "swaps") getTrades();
        else getCrossTrade();

        document.getElementById("btn_modal_token_list_close").click();
    }

    async function getBalance(_token) {
        let chain = $selectChain.chain;
        const web3Public = $rubicSDK.web3PublicService.getWeb3Public(
            chain.symbol
        );

        let bigNum;
        try {
            if (_token.address == NATIVE_TOKEN_ADDRESS) {
                bigNum = await web3Public.getBalance($walletAddress);
            } else {
                bigNum = await web3Public.getBalance(
                    $walletAddress,
                    _token.address
                );
            }

            let balance = bigNum
                .dividedBy(Math.pow(10, _token.decimals))
                .toNumber();
            token = {
                ..._token,
                balance: Number.isInteger(balance)
                    ? balance
                    : balance.toFixed(4),
            };
        } catch (err) {
            token = {
                ..._token,
                balance: 0,
            };
        }
    }

    function handleFavorite() {
        isFavorite = isFavorite ? false : true;

        let json = localStorage.getItem("favorites");
        let favorites = [];
        if (json) favorites = JSON.parse(json);

        if (isFavorite) {
            favorites.push(token);
        } else {
            favorites = favorites.filter(
                (f) =>
                    !(
                        f.symbol == token.symbol &&
                        f.blockchainNetwork == token.blockchainNetwork
                    )
            );
        }
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }

    let isFavorite = false;
    $: {
        if ($storeWalletProvider && $walletAddress) {
            if (!token.hasOwnProperty("balance")) getBalance(token);
        }

        let json = localStorage.getItem("favorites");
        let favorites = [];
        if (json) favorites = JSON.parse(json);
        let favorite = favorites.find(
            (f) =>
                f.symbol == token.symbol &&
                f.blockchainNetwork == token.blockchainNetwork
        );
        isFavorite = favorite ? true : false;
    }
</script>

<div
    class="flex justify-between items-center gap-3 token-item p-2 rounded-lg"
    class:mt-5={i != 0}
    on:click={handleSelectToken}
>
    <img src={token.image} alt={token.symbol} width="32" height="32" />
    <div class="flex-col flex-grow text-white">
        <div class="text-sm font-medium">{token.symbol}</div>
        <div class="text-xs font-thin">{token.name}</div>
    </div>
    {#if token.hasOwnProperty("balance") && token.balance > 0}
        <span class="text-white">{token.balance}</span>
    {/if}
    {#if isFavorite}
        <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="yellow"
            xmlns="http://www.w3.org/2000/svg"
            on:click|stopPropagation={handleFavorite}
        >
            <path
                d="M39.8293 22.3723L40.0628 22.9589L40.6927 23.0003L61.4679 24.3666L45.5213 37.8856L45.0447 38.2897L45.199 38.8953L50.4287 59.4198L32.5343 48.1101L32 47.7724L31.4657 48.1101L13.5713 59.4198L18.8013 38.8943L18.9556 38.2887L18.4789 37.8846L2.53226 24.3668L23.3072 23.0005L23.9372 22.959L24.1707 22.3725L32 2.70389L39.8293 22.3723Z"
                stroke="yellow"
                stroke-width="3"
            />
        </svg>
    {:else}
        <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            on:click|stopPropagation={handleFavorite}
        >
            <path
                d="M39.8293 22.3723L40.0628 22.9589L40.6927 23.0003L61.4679 24.3666L45.5213 37.8856L45.0447 38.2897L45.199 38.8953L50.4287 59.4198L32.5343 48.1101L32 47.7724L31.4657 48.1101L13.5713 59.4198L18.8013 38.8943L18.9556 38.2887L18.4789 37.8846L2.53226 24.3668L23.3072 23.0005L23.9372 22.959L24.1707 22.3725L32 2.70389L39.8293 22.3723Z"
                stroke="white"
                stroke-width="3"
            />
        </svg>
    {/if}
</div>

<style>
    .token-item:hover {
        cursor: pointer;
        border: 1px solid #c921cd;
    }

    svg {
        width: 24px;
        height: 24px;
    }
</style>
