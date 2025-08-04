class BaseService {
    constructor(model) {
        this.model = model;
    }

    async findById(id) {
        const record = await this.model.findByPk(id);
        if (!record) {
            throw { status: 404, message: `${this.model.name} not found.` };
        }
        return record;
    }

    async delete(id) {
        const record = await this.findById(id);
        await record.destroy();
        return { message: `${this.model.name} deleted successfully.` };
    }

    async getAll(where = {}) {
        return await this.model.findAll({ where });
    }
}

module.exports = BaseService;