import { DataSource } from "typeorm";
import { ProductCategory } from "../entity/ProductCategory.js";
export default class CreateProductCategorySeeds {
    async run(dataSourse) {
        console.log("Preparando registros iniciais para a tabela `product_categories`...");
        const categoryRepository = dataSourse.getRepository(ProductCategory);
        const existingCount = await categoryRepository.count();
        if (existingCount) {
            console.log("A tabela `product_categories` já possui conteúdo. Seed ignorada.");
            return;
        }
        const category = [
            { name: "Papelaria" },
            { name: "Informática" },
            { name: "Limpeza" }
        ];
        await categoryRepository.save(category);
        console.log("Registros de categorias inseridos com êxito.");
    }
}
//# sourceMappingURL=CreateProductCategorySeeds.js.map