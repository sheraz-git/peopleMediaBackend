import { IGeneralInterface } from "./interfaces/general.Interface";

class GeneralRepositry<T> implements IGeneralInterface<T> {
    private model: any;
    constructor(model: any) {
        this.model = model
    }
    create = async (payload: T): Promise<T> => {
        return await this.model.create(payload)
    }
    findOne = async (payload: Partial<T>): Promise<T> => {
        return await this.model.findOne(payload)
    }

}
export default GeneralRepositry;