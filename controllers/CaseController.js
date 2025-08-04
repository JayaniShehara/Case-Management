const CaseService = require('../services/CaseService');

exports.createCase = async (req, res) => {
    try {
        const newCase = await CaseService.create(req.body);
        res.status(201).json({ message: 'Case registered', case: newCase });
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || 'Failed to register case' });
    }
};

exports.assignDate = async (req, res) => {
    try {
        const updatedCase = await CaseService.assignDate(req.params.id, req.body.proceedingDate);
        res.json({ message: 'Date assigned', case: updatedCase });
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || 'Failed to assign date' });
    }
};

exports.updateCaseStage = async (req, res) => {
    try {
        const updatedCase = await CaseService.updateStage(req.params.id, req.body.stage);
        res.json({ message: 'Stage updated', case: updatedCase });
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || 'Failed to update stage' });
    }
};

exports.getAllCases = async (req, res) => {
    try {
        const cases = await CaseService.getAll(req.query.stage);
        res.json(cases);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch cases' });
    }
};

exports.generateReports = async (req, res) => {
    try {
        const reports = await CaseService.generateReports(req.query.stage);
        res.json(reports);
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || 'Failed to generate report' });
    }
};

exports.deleteCase = async (req, res) => {
    try {
        const result = await CaseService.delete(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || 'Failed to delete case' });
    }
};