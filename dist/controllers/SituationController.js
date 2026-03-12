import express from "express";
import { AppDataSource } from "../data-source.js";
import { Situation } from "../entity/Situation.js";
import { PaginationService } from "../services/PaginationService.js";
const router = express.Router();
// Cria uma nova situação.
router.post("/situacao", async (req, res) => {
    try {
        const data = req.body;
        const situationRepository = AppDataSource.getRepository(Situation);
        const newSituation = situationRepository.create(data);
        await situationRepository.save(newSituation);
        res.status(201).json({
            messagem: "Situação cadastrada com sucesso!",
            situation: newSituation,
        });
    }
    catch (error) {
        res.status(404).json({
            messagem: "Error ao cadastradar situação!"
        });
    }
});
// Lista situações com suporte a paginação.
router.get("/situacao", async (req, res) => {
    try {
        const situationRepository = AppDataSource.getRepository(Situation);
        const page = Number(req.query.page) || 1;
        const limite = Number(req.query.limite) || 10;
        const result = await PaginationService.paginate(situationRepository, page, limite, { id: "DESC" });
        res.status(200).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Error ao listar situações!"
        });
        return;
    }
});
// Busca uma situação específica pelo id.
router.get("/situacao/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const situationRepository = AppDataSource.getRepository(Situation);
        const situation = await situationRepository.findOneBy({ id });
        if (!situation) {
            return res.status(404).json({
                messagem: "Id da situação não encontrada!"
            });
        }
        res.status(200).json(situation);
        return;
    }
    catch (error) {
        res.status(500).json({
            messagem: "Algo deu errado no processamento!"
        });
        return;
    }
});
// Atualiza os dados de uma situação existente.
router.put("/situacao/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const data = req.body;
        const situationRepository = AppDataSource.getRepository(Situation);
        const situation = await situationRepository.findOneBy({ id });
        if (!situation) {
            return res.status(404).json({
                messagem: "Id da situação não encontrada!"
            });
        }
        situationRepository.merge(situation, data);
        const update = await situationRepository.save(situation);
        res.status(200).json({
            messagem: "Situação atualizada com sucesso!",
            situation: update
        });
    }
    catch (error) {
        res.status(500).json({
            messagem: "Algo deu errado no processamento!"
        });
        return;
    }
});
// Remove uma situação pelo id.
router.delete("/situacao/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const situationRepository = AppDataSource.getRepository(Situation);
        const situation = await situationRepository.findOneBy({ id });
        if (!situation) {
            return res.status(404).json({
                messagem: "Id da situação não encontrada!"
            });
        }
        await situationRepository.remove(situation);
        res.status(200).json({
            messagem: "Situação removida com sucesso!",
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
//# sourceMappingURL=SituationController.js.map