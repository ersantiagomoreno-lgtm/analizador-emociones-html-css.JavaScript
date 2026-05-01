async function analyzeSentiment() {
    const Text = document.getElementById('inputText').value;
    const model = await toxicity.load();
    const result = document.getElementById('result');
    const predictions = await model.classify([Text]);
    // Placeholder for actual sentiment analysis logic
    let resultText = 'Sentiment Analysis Result:\n';
    predictions.forEach(prediction => {
        const match = prediction.results[0].match;
        const prob = prediction.results[0].probabilities[1];
        resultText += `${prediction.label}: ${match} (Probabilidad: ${(prob * 100).toFixed(2)}%)\n`;
    });

    console.log(predictions);
    document.getElementById('result').innerText = resultText;
    result.classList.add('show');
}