import { DataSource } from "typeorm";
import { Product } from "../entity/Product.js";
import { ProductSituation } from "../entity/ProductSituation.js";
import { ProductCategory } from "../entity/ProductCategory.js";
export default class CreateProductSeeds {
    async run(dataSourse) {
        console.log("Preparando registros iniciais para a tabela `products`...");
        const productRepository = dataSourse.getRepository(Product);
        const situationRepository = dataSourse.getRepository(ProductSituation);
        const categoryRepository = dataSourse.getRepository(ProductCategory);
        const existingCount = await productRepository.count();
        if (existingCount) {
            console.log("A tabela `products` já possui conteúdo. Seed ignorada.");
            return;
        }
        const papelaria = await categoryRepository.findOne({
            where: { name: "Papelaria" }
        });
        const informatica = await categoryRepository.findOne({
            where: { name: "Informática" }
        });
        const limpeza = await categoryRepository.findOne({
            where: { name: "Limpeza" }
        });
        if (!papelaria || !informatica || !limpeza) {
            console.log("Categorias base não localizadas. Execute primeiro a seed de categorias.");
            return;
        }
        const emEstoque = await situationRepository.findOne({
            where: { name: "Em estoque" }
        });
        const reservado = await situationRepository.findOne({
            where: { name: "Reservado" }
        });
        const descontinuado = await situationRepository.findOne({
            where: { name: "Descontinuado" }
        });
        if (!emEstoque || !reservado || !descontinuado) {
            console.log("Situações de produto base não localizadas. Execute primeiro a seed de product_situations.");
            return;
        }
        const product = [
            {
                name: "Caderno Executivo",
                productCategory: papelaria,
                productSituation: emEstoque
            },
            {
                name: "Mouse Sem Fio",
                productCategory: informatica,
                productSituation: reservado
            },
            {
                name: "Detergente Neutro",
                productCategory: limpeza,
                productSituation: descontinuado
            }
        ];
        await productRepository.save(product);
        console.log("Registros de produtos inseridos com êxito.");
    }
}
//# sourceMappingURL=CreateProductSeeds.js.map