
async function testPollinations() {
    const topic = "future of healthcare technology";
    const imagePrompt = "Professional corporate healthcare technology looking at data, minimalist: " + topic;
    const encodedPrompt = encodeURIComponent(imagePrompt);
    const imageModels = ['flux', 'turbo', 'sana'];

    for (const model of imageModels) {
        try {
            const seed = Math.floor(Math.random() * 1000000);
            const imgUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1200&height=675&nologo=true&seed=${seed}&model=${model}`;
            
            console.log(`[Testing ${model}] URL: ${imgUrl}`);
            const start = Date.now();
            const response = await fetch(imgUrl);
            const duration = Date.now() - start;

            if (response.ok) {
                console.log(`✅ Success with ${model} in ${duration}ms. Status: ${response.status}`);
                // In a real test we'd check if it's an image, but headers should suffice
                console.log(`Content-Type: ${response.headers.get('content-type')}`);
            } else {
                console.log(`❌ Failed with ${model}. Status: ${response.status}`);
            }
        } catch (err) {
            console.log(`💥 Error with ${model}: ${err.message}`);
        }
    }
}

testPollinations();
