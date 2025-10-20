const { ANIME } = require('./dist/index.js');

async function testProviders() {
    console.log('🎌 Testing Anime Providers...\n');

    // Test Gogoanime
    try {
        console.log('📺 Testing Gogoanime...');
        const gogoanime = new ANIME.Gogoanime();
        const results = await gogoanime.search("naruto");
        console.log('✅ Gogoanime working! Results:', results.results?.length || 0);
        if (results.results?.[0]) {
            console.log('   First result:', results.results[0].title);
        }
    } catch (error) {
        console.log('❌ Gogoanime failed:', error.message);
    }

    // Test Zoro
    try {
        console.log('\n🦹 Testing Zoro...');
        const zoro = new ANIME.Zoro();
        const results = await zoro.search("one piece");
        console.log('✅ Zoro working! Results:', results.results?.length || 0);
        if (results.results?.[0]) {
            console.log('   First result:', results.results[0].title);
        }
    } catch (error) {
        console.log('❌ Zoro failed:', error.message);
    }

    // Test 9anime
    try {
        console.log('\n🔢 Testing 9anime...');
        const nineanime = new ANIME.NineAnime();
        const results = await nineanime.search("demon slayer");
        console.log('✅ 9anime working! Results:', results.results?.length || 0);
        if (results.results?.[0]) {
            console.log('   First result:', results.results[0].title);
        }
    } catch (error) {
        console.log('❌ 9anime failed:', error.message);
    }
}

testProviders().catch(console.error);