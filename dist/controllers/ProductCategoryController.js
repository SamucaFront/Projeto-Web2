import express from "express";
import { AppDataSource } from "../data-source.js";
import { ProductCategory } from "../entity/ProductCategory.js";
import { PaginationService } from "../services/PaginationService.js";
const router = express.Router();
// Cria uma nova categoria de produto.
router.post("/categoriaproduto", async (req, res) => {
    try {
        const data = req.body;
        const productCategoryRepository = AppDataSource.getRepository(ProductCategory);
        const newProductCategory = productCategoryRepository.create(data);
        await productCategoryRepository.save(newProductCategory);
        res.status(201).json({
            messagem: "Categoria do produto cadastrada com sucesso!",
            productCategory: newProductCategory,
        });
    }
    catch (error) {
        res.status(500).json({
            messagem: "Error ao cadastradar categoria do produto!"
        });
    }
});
// Lista categorias de produto com suporte a paginação.
router.get("/categoriaproduto", async (req, res) => {
    try {
        const productCategoryRepository = AppDataSource.getRepository(ProductCategory);
        const page = Number(req.query.page) || 1;
        const limite = Number(req.query.limite) || 10;
        const result = await PaginationService.paginate(productCategoryRepository, page, limite, { id: "DESC" });
        res.status(200).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Error ao listar categorias de produtos!"
        });
        return;
    }
});
// Busca uma categoria de produto específica pelo id.
router.get("/categoriaproduto/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const productCategoryRepository = AppDataSource.getRepository(ProductCategory);
        const productCategory = await productCategoryRepository.findOneBy({ id });
        if (!productCategory) {
            return res.status(404).json({
                messagem: "Id da categoria do produto não encontrada!"
            });
        }
        res.status(200).json(productCategory);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Algo deu errado no processamento!"
        });
        return;
    }
});
// Atualiza os dados de uma categoria de produto existente.
router.put("/categoriaproduto/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const data = req.body;
        const productCategoryRepository = AppDataSource.getRepository(ProductCategory);
        const productCategory = await productCategoryRepository.findOneBy({ id });
        if (!productCategory) {
            return res.status(404).json({
                messagem: "Id da categoria do produto não encontrada!"
            });
        }
        productCategoryRepository.merge(productCategory, data);
        const update = await productCategoryRepository.save(productCategory);
        res.status(200).json({
            messagem: "Categoria do produto atualizada com sucesso!",
            productCategory: update
        });
    }
    catch (error) {
        res.status(500).json({
            messagem: "Algo deu errado no processamento!"
        });
        return;
    }
});
// Remove uma categoria de produto pelo id.
router.delete("/categoriaproduto/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const productCategoryRepository = AppDataSource.getRepository(ProductCategory);
        const productCategory = await productCategoryRepository.findOneBy({ id });
        if (!productCategory) {
            return res.status(404).json({
                messagem: "Id da categoria do produto não encontrada!"
            });
        }
        await productCategoryRepository.remove(productCategory);
        res.status(200).json({
            messagem: "Categoria do produto removida com sucesso!"
        });
    }
    catch (error) {
        res.status(500).json({
            messagem: "Algo deu errado no processamento!"
        });
        return;
    }
});
export default router;
//# sourceMappingURL=ProductCategoryController.js.map