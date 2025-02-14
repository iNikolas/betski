import { Request, Response } from "express";

import promoService from "../services/promo.service";
import { ICreatePromoDto } from "../@types";

class PromoController {
  async createPromo(req: Request, res: Response): Promise<Response> {
    const promoData: ICreatePromoDto = req.body;

    const newPromo = await promoService.createPromo(promoData);
    return res.status(201).json(newPromo);
  }

  async getActivePromos(req: Request, res: Response): Promise<Response> {
    const promos = await promoService.getActivePromos();
    return res.status(200).json(promos);
  }

  async getPromoById(req: Request, res: Response): Promise<Response> {
    const { promoId } = req.params;

    const promo = await promoService.getPromoById(promoId);
    if (!promo) {
      return res.status(404).json({ message: "Promo not found" });
    }
    return res.status(200).json(promo);
  }

  async updatePromo(req: Request, res: Response): Promise<Response> {
    const { promoId } = req.params;
    const promoData = req.body;

    const updatedPromo = await promoService.updatePromo(promoId, promoData);
    if (!updatedPromo) {
      return res.status(404).json({ message: "Promo not found" });
    }
    return res.status(200).json(updatedPromo);
  }

  async deactivatePromo(req: Request, res: Response): Promise<Response> {
    const { promoId } = req.params;

    const deactivatedPromo = await promoService.deactivatePromo(promoId);
    if (!deactivatedPromo) {
      return res.status(404).json({ message: "Promo not found" });
    }
    return res.status(200).json(deactivatedPromo);
  }

  async deletePromo(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;

    const deletedPromo = await promoService.deletePromo(id);
    if (!deletedPromo) {
      return res.status(404).json({ message: "Promo not found" });
    }
    return res.status(200).json({ message: "Promo deleted successfully" });
  }
}

export const promoController = new PromoController();
