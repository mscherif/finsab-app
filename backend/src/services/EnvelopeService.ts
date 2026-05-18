import { Repository } from 'typeorm';
import { Envelope } from '../entities';
import { AppDataSource } from '../database/dataSource';

export class EnvelopeService {
  private envelopeRepository: Repository<Envelope>;

  constructor() {
    this.envelopeRepository = AppDataSource.getRepository(Envelope);
  }

  async createEnvelope(
    budgetId: string,
    name: string,
    limit: number,
    color: string,
    order: number = 0
  ) {
    const envelope = this.envelopeRepository.create({
      budgetId,
      name,
      limit,
      color,
      order,
    });

    return await this.envelopeRepository.save(envelope);
  }

  async getEnvelopesByBudget(budgetId: string) {
    return await this.envelopeRepository.find({
      where: { budgetId },
      relations: ['transactions'],
      order: { order: 'ASC' },
    });
  }

  async getEnvelopeById(envelopeId: string) {
    const envelope = await this.envelopeRepository.findOne({
      where: { id: envelopeId },
      relations: ['transactions'],
    });

    if (!envelope) {
      throw new Error('Envelope not found');
    }

    return envelope;
  }

  async updateEnvelope(envelopeId: string, data: Partial<Envelope>) {
    const envelope = await this.getEnvelopeById(envelopeId);
    Object.assign(envelope, data);
    return await this.envelopeRepository.save(envelope);
  }

  async deleteEnvelope(envelopeId: string) {
    const envelope = await this.getEnvelopeById(envelopeId);
    await this.envelopeRepository.remove(envelope);
    return { message: 'Envelope deleted successfully' };
  }

  async reorderEnvelopes(budgetId: string, envelopeIds: string[]) {
    const envelopes = await this.getEnvelopesByBudget(budgetId);

    envelopes.forEach((envelope) => {
      envelope.order = envelopeIds.indexOf(envelope.id);
    });

    return await this.envelopeRepository.save(envelopes);
  }
}
