import { ITransaction } from "../entities/ITransacrion";

export interface ITransactionRepository {
    create(value: number, typeId: number, userId: string): Promise<void>;
    listAll(): Promise<ITransaction[]>;
}