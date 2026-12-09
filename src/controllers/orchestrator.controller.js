const orchestratorService = require(
    '../services/orchestrator.service'
);

function health(req, res) {

    res.status(200).json({
        status: 'ok',
        service: 'orchestrator-service'
    });
}

async function createExecution(req, res) {

    try {

        const execution = await orchestratorService.execute();

        // Construir la respuesta según el contrato
        res.status(200).json(execution);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
}

module.exports = {
    health,
    createExecution
};