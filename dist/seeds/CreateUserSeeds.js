import { DataSource } from "typeorm";
import { User } from "../entity/User.js";
import { Situation } from "../entity/Situation.js";
export default class CreateUserSeeds {
    async run(dataSourse) {
        console.log("Preparando registros iniciais para a tabela `users`...");
        const userRepository = dataSourse.getRepository(User);
        const situationRepository = dataSourse.getRepository(Situation);
        const existingCount = await userRepository.count();
        if (existingCount) {
            console.log("A tabela `users` já possui conteúdo. Seed ignorada.");
            return;
        }
        const operacional = await situationRepository.findOne({
            where: { nameSituation: "Operacional" }
        });
        const suspenso = await situationRepository.findOne({
            where: { nameSituation: "Suspenso" }
        });
        const emRevisao = await situationRepository.findOne({
            where: { nameSituation: "Em revisão" }
        });
        if (!operacional || !suspenso || !emRevisao) {
            console.log("Situações base não localizadas. Execute primeiro a seed de situations.");
            return;
        }
        const users = [
            {
                name: "Lucas Andrade",
                email: "lucas.andrade@exemplo.com",
                situation: operacional
            },
            {
                name: "Camila Nunes",
                email: "camila.nunes@exemplo.com",
                situation: suspenso
            },
            {
                name: "Rafael Porto",
                email: "rafael.porto@exemplo.com",
                situation: emRevisao
            }
        ];
        await userRepository.save(users);
        console.log("Registros de usuários inseridos com êxito.");
    }
}
//# sourceMappingURL=CreateUserSeeds.js.map