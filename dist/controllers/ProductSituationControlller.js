import express from "express";
import { AppDataSource } from "../data-source.js";
import { ProductSituation } from "../entity/ProductSituation.js";
import { PaginationService } from "../services/PaginationService.js";
const router = express.Router();
// Cria uma nova situação de produto.
router.post("/situacaoproduto", async (req, res) => {
    try {
        const data = req.body;
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const newProductSituation = productSituationRepository.create(data);
        await productSituationRepository.save(newProductSituation);
        res.status(201).json({
            messagem: "Situação do produto cadastrada com sucesso!",
            productSituation: newProductSituation,
        });
    }
    catch (error) {
        res.status(500).json({
            messagem: "Error ao cadastradar situação do produto!"
        });
    }
});
// Lista situações de produto com suporte a paginação.
router.get("/situacaoproduto", async (req, res) => {
    try {
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const page = Number(req.query.page) || 1;
        const limite = Number(req.query.limite) || 10;
        const result = await PaginationService.paginate(productSituationRepository, page, limite, { id: "DESC" });
        res.status(200).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Error ao listar situação de produtos!"
        });
        return;
    }
});
// Busca uma situação de produto específica pelo id.
router.get("/situacaoproduto/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const productSituation = await productSituationRepository.findOneBy({ id });
        if (!productSituation) {
            return res.status(404).json({
                messagem: "Id da situaçao do produto não encontrado!"
            });
        }
        res.status(200).json(productSituation);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Algo deu errado no processamento!"
        });
        return;
    }
});
// Atualiza os dados de uma situação de produto existente.
router.put("/situacaoproduto/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const data = req.body;
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const productSituation = await productSituationRepository.findOneBy({ id });
        if (!productSituation) {
            return res.status(404).json({
                messagem: "Id da situaçao do produto não encontrado!"
            });
        }
        productSituationRepository.merge(productSituation, data);
        const update = await productSituationRepository.save(productSituation);
        res.status(200).json({
            messagem: "Situação do produto atualizada com sucesso!",
            productSituation: update
        });
    }
    catch (error) {
        res.status(500).json({
            messagem: "Algo deu errado no processamento!"
        });
        return;
    }
});
// Remove uma situação de produto pelo id.
router.delete("/situacaoproduto/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const productSituationRepository = AppDataSource.getRepository(ProductSituation);
        const productSituation = await productSituationRepository.findOneBy({ id });
        if (!productSituation) {
            return res.status(404).json({
                messagem: "Id da situaçao do produto não encontrado!"
            });
        }
        await productSituationRepository.remove(productSituation);
        res.status(200).json({
            messagem: "Situação do produto removida com sucesso!"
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
//# sourceMappingURL=ProductSituationControlller.js.map