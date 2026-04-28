import * as planService from '../services/planService.js';

export async function createPlan(req, res) {
  const plan = await planService.createPlan(req.body, req.user);
  res.status(201).json(plan);
}

export async function getPlans(req, res) {
  const plans = await planService.getPlans(req.user);
  res.json(plans);
}

export async function getPlan(req, res) {
  const plan = await planService.getPlan(req.params.id, req.user);
  res.json(plan);
}

export async function updatePlan(req, res) {
  const plan = await planService.updatePlan(req.params.id, req.body, req.user);
  res.json(plan);
}

export async function deletePlan(req, res) {
  const plan = await planService.deletePlan(req.params.id, req.user);
  res.json(plan);
}
