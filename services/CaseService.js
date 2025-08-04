const BaseService = require('./BaseService');
const Case = require('../models/Case');
const sequelize = require('../config/database');

class CaseService extends BaseService {
    constructor() {
        super(Case);
    }

    async create({ title, category, subcategory }) {
        return await this.model.create({
            title,
            category,
            subcategory,
            stage: 'filing'
        });
    }

    async assignDate(id, proceedingDate) {
        const caseToUpdate = await this.findById(id);
        caseToUpdate.proceedingDate = proceedingDate;
        await caseToUpdate.save();
        return caseToUpdate;
    }

    async updateStage(id, stage) {
        const caseToUpdate = await this.findById(id);
        caseToUpdate.stage = stage;
        await caseToUpdate.save();
        return caseToUpdate;
    }

    async generateReports(stageFilter) {
        const whereCondition = stageFilter ? { stage: stageFilter } : {};

        const casesCount = await this.model.findAll({
            attributes: [
                'stage',
                [sequelize.fn('COUNT', sequelize.col('stage')), 'count']
            ],
            group: ['stage'],
            where: whereCondition,
            raw: true
        });

        if (casesCount.length === 0) {
            throw { status: 404, message: 'No cases found for the specified filter.' };
        }

        return casesCount;
    }
}

module.exports = new CaseService();