import { DataSource } from "typeorm";
import { Situation } from "../entity/Situation.js";
export default class CreateSituationSeeds {
    async run(dataSourse) {
        console.log("Preparando registros iniciais para a tabela `situations`...");
        const situationRepository = dataSourse.getRepository(Situation);
        const existingCount = await situationRepository.count();
        if (existingCount) {
            console.log("A tabela `situations` já possui conteúdo. Seed ignorada.");
            return;
        }
        const situations = [
            { nameSituation: "Operacional" },
            { nameSituation: "Suspenso" },
            { nameSituation: "Em revisão" }
        ];
        await situationRepository.save(situations);
        console.log("Registros de situações inseridos com êxito.");
    }
}
//# sourceMappingURL=CreateSituationSeeds.js.map