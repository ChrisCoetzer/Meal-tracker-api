import * as logService from '../services/logService.js';

export async function createLog(req, res) {
  const log = await logService.createLog(req.body, req.user);
  res.status(201).json(log);
}

export async function getLogs(req, res) {
  const logs = await logService.getLogs(req.user);
  res.json(logs);
}

export async function getLog(req, res) {
  const log = await logService.getLog(req.params.id, req.user);
  res.json(log);
}

export async function updateLog(req, res) {
  const log = await logService.updateLog(req.params.id, req.body, req.user);
  res.json(log);
}

export async function deleteLog(req, res) {
  const log = await logService.deleteLog(req.params.id, req.user);
  res.json(log);
}
