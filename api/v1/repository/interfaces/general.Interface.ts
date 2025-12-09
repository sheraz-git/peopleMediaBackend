export interface IGeneralInterface<T>{
    create(payload:T):Promise<T>;
    findOne(payload:T):Promise<T>;
}