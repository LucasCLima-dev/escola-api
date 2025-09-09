import { prisma } from '../prisma.js';

export async function listarProfessores(req, res) {
  const professores = await prisma.professor.findMany({ orderBy: { id: 'asc' } });
  res.json(professores);
}

export async function criarProfessor(req, res) {
  const { nome, email, idade } = req.body;
  if (!nome || !email || !idade) {
    return res.status(400).json({ erro: 'nome, email e idade são obrigatórios' });
  }
  const idadeNum = Number(idade);
  if (!Number.isInteger(idadeNum) || idadeNum < 0) {
    return res.status(400).json({ erro: 'idade inválida' });
  }
  try {
    const novo = await prisma.professor.create({ data: { nome, email, idade: idadeNum } });
    return res.status(201).json(novo);
  } catch (e) {
    if (e.code === 'P2002') return res.status(409).json({ erro: 'email já cadastrado' });
    return res.status(500).json({ erro: 'erro ao criar professor' });
  }
}

export async function atualizarProfessor(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ erro: 'ID inválido' });
  const { nome, email } = req.body;
  if (!nome && !email) return res.status(400).json({ erro: 'informe nome e/ou email' });

  try {
    const existe = await prisma.professor.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ erro: 'professor não encontrado' });

    const atualizado = await prisma.professor.update({
      where: { id },
      data: { ...(nome && { nome }), ...(email && { email }) },
    });
    return res.json(atualizado);
  } catch (e) {
    if (e.code === 'P2002') return res.status(409).json({ erro: 'email já cadastrado' });
    return res.status(500).json({ erro: 'erro ao atualizar professor' });
  }
}

export async function excluirProfessor(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ erro: 'ID inválido' });
  try {
    await prisma.professor.delete({ where: { id } });
    return res.status(204).send();
  } catch (e) {
    if (e.code === 'P2025') return res.status(404).json({ erro: 'professor não encontrado' });
    return res.status(500).json({ erro: 'erro ao excluir professor' });
  }
}
