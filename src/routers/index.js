import { Router } from 'express';
import {
  listarAlunos,
  criarAluno,
  atualizarAluno,
  excluirAluno
} from '../controllers/alunoController.js';
import {
  listarProfessores,
  criarProfessor,
  atualizarProfessor,
  excluirProfessor
} from '../controllers/professorController.js';

const router = Router();

// Rotas Alunos
router.get('/alunos', listarAlunos);
router.post('/alunos', criarAluno);
router.put('/alunos/:id', atualizarAluno);
router.delete('/alunos/:id', excluirAluno);

// Rotas Professores
router.get('/professores', listarProfessores);
router.post('/professores', criarProfessor);
router.put('/professores/:id', atualizarProfessor);
router.delete('/professores/:id', excluirProfessor);

export default router;
