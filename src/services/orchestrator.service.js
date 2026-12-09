const { randomUUID } = require('node:crypto');

async function execute() {

    const correlationId = randomUUID();

    const acquisitionResponse = await fetch(process.env.ACQUISITION_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
    });

    if (!acquisitionResponse.ok) {
        throw new Error(`ACQUISITION_BAD_STATUS:${acquisitionResponse.status}`);
    }

    const sample = await acquisitionResponse.json();

    const predictionResponse = await fetch(process.env.PREDICTION_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            features: sample.features,
            meta: {
                dataId: sample.dataId,
                source: 'orchestrator',
                correlationId: correlationId
            }
        })
    });

    if (!predictionResponse.ok) {
        throw new Error(`PREDICTION_BAD_STATUS:${predictionResponse.status}`);
    }

    const prediction = await predictionResponse.json();

    return {
        dataId: sample.dataId,
        predictionId: prediction.predictionId,
        prediction: prediction.prediction,
        timestamp: prediction.timestamp
    };
}

module.exports = {
    execute
};