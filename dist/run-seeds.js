import { AppDataSource } from "./data-source.js";
import CreateSituationSeeds from "./seeds/CreateSituationSeeds.js";
import CreateUserSeeds from "./seeds/CreateUserSeeds.js";
import CreateProductCategorySeeds from "./seeds/CreateProductCategorySeeds.js";
import CreateProductSituationSeeds from "./seeds/CreateProductSituationSeeds.js";
import CreateProductSeeds from "./seeds/CreateProductSeeds.js";
const runSeeds = async () => {
    console.log("Abrindo conexão para executar a carga inicial...");
    await AppDataSource.initialize();
    console.log("Conexão estabelecida com o banco.");
    try {
        const situationsSeeds = new CreateSituationSeeds();
        await situationsSeeds.run(AppDataSource);
        const userSeeds = new CreateUserSeeds();
        await userSeeds.run(AppDataSource);
        const categorySeeds = new CreateProductCategorySeeds();
        await categorySeeds.run(AppDataSource);
        const productSituation = new CreateProductSituationSeeds();
        await productSituation.run(AppDataSource);
        const product = new CreateProductSeeds();
        await product.run(AppDataSource);
        console.log("Carga inicial finalizada sem pendências.");
    }
    catch (error) {
        console.log("Falha durante a execução das seeds:", error);
    }
    finally {
        await AppDataSource.destroy();
        console.log("Conexão encerrada após a execução das seeds.");
    }
};
runSeeds();
//# sourceMappingURL=run-seeds.js.map