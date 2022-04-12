<script>
    import Header from './components/Header.svelte';
    import Footer from './components/Footer.svelte';
    import { Router, Route } from 'svelte-routing';
    import Home from './routes/Home.svelte';
    import MyTrades from './routes/MyTrades.svelte';
  
    export let url = '';
</script>

<Router url="{url}">
    <div class="flex flex-col" style="min-height: 100vh;">
        <Header />
        <div class="flex flex-grow">
            <Route path="/"><Home /></Route>
            <Route path="/my-trades"><MyTrades /></Route>
        </div>
        <Footer />
    </div>
</Router>