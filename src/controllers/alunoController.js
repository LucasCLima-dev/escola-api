import { prisma } from '../prisma.js';

// GET /alunos
export async function listarAlunos(req, res) {
  const alunos = await prisma.aluno.findMany({ orderBy: { id: 'asc' } });
  res.json(alunos);
}

// POST /alunos  (application/x-www-form-urlencoded)
export async function criarAluno(req, res) {
  const { nome, email, idade } = req.body;
  if (!nome || !email || !idade) {
    return res.status(400).json({ erro: 'nome, email e idade são obrigatórios' });
  }
  const idadeNum = Number(idade);
  if (!Number.isInteger(idadeNum) || idadeNum < 0) {
    return res.status(400).json({ erro: 'idade inválida' });
  }
  try {
    const novo = await prisma.aluno.create({ data: { nome, email, idade: idadeNum } });
    // 201 Created para criação de recurso
    return res.status(201).json(novo);
  } catch (e) {
    if (e.code === 'P2002') {
      return res.status(409).json({ erro: 'email já cadastrado' });
    }
    return res.status(500).json({ erro: 'erro ao criar aluno' });
  }
}

// PUT /alunos/:id  (atualiza nome e email)
export async function atualizarAluno(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID inválido' });
  }
  const { nome, email } = req.body;
  if (!nome && !email) {
    return res.status(400).json({ erro: 'informe nome e/ou email' });
  }
  try {
    const existe = await prisma.aluno.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ erro: 'aluno não encontrado' });

    const atualizado = await prisma.aluno.update({
      where: { id },
      data: { ...(nome && { nome }), ...(email && { email }) },
    });
    return res.json(atualizado);
  } catch (e) {
    if (e.code === 'P2002') {
      return res.status(409).json({ erro: 'email já cadastrado' });
    }
    return res.status(500).json({ erro: 'erro ao atualizar aluno' });
  }
}

// DELETE /alunos/:id
export async function excluirAluno(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ erro: 'ID inválido' });
  }
  try {
    await prisma.aluno.delete({ where: { id } });
    // 204 No Content para deleção sem payload
    return res.status(204).send();
  } catch (e) {
    if (e.code === 'P2025') return res.status(404).json({ erro: 'aluno não encontrado' });
    return res.status(500).json({ erro: 'erro ao excluir aluno' });
  }
}
