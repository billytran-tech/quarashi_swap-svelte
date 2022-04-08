<script>
	import '../app.css';
	import Navbar from '../components/Navbar.svelte';
	import Footer from '../components/Footer.svelte';
</script>

<div class="flex flex-col" style="min-height: 100vh;">
	<Navbar />
	<slot />
	<Footer />
</div>