import { DataSource } from "typeorm";
import { ProductSituation } from "../entity/ProductSituation.js";
export default class CreateProductSituationSeeds {
    async run(dataSourse) {
        console.log("Preparando registros iniciais para a tabela `product_situations`...");
        const situationRepository = dataSourse.getRepository(ProductSituation);
        const existingCount = await situationRepository.count();
        if (existingCount) {
            console.log("A tabela `product_situations` já possui conteúdo. Seed ignorada.");
            return;
        }
        const situation = [
            { name: "Em estoque" },
            { name: "Reservado" },
            { name: "Descontinuado" }
        ];
        await situationRepository.save(situation);
        console.log("Registros de situação de produto inseridos com êxito.");
    }
}
//# sourceMappingURL=CreateProductSituationSeeds.js.map