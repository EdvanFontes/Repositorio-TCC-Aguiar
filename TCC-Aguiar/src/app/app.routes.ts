import { Routes } from '@angular/router';
import { authGuard } from './guards/authGuard';
import { Inicio } from './pages/inicio/inicio';
import { Login } from './pages/login/login';
import { Cadastro } from './pages/cadastro/cadastro';
import { Sidebar } from './components/sidebar/sidebar';
import { Home } from './pages/home/home';
import { Notificacoes } from './pages/notificacoes/notificacoes';
import { Busca } from './pages/busca/busca';
import { ResultadosBusca } from './pages/resultados-busca/resultados-busca';
import { ResultadosNaoEncontrados } from './pages/resultados-nao-encontrados/resultados-nao-encontrados';
import { Posts } from './pages/posts/posts';
import { CriarPost } from './pages/criar-post/criar-post';
import { VerPost } from './pages/ver-post/ver-post';
import { Comentarios } from './pages/comentarios/comentarios';
import { EscreverComentarios } from './pages/escrever-comentarios/escrever-comentarios';
import { Perfil } from './pages/perfil/perfil';
import { PerfilAlheio } from './pages/perfil-alheio/perfil-alheio';
import { Amigos } from './pages/amigos/amigos';
import { Seguidores } from './pages/seguidores/seguidores';
import { Admin } from './pages/admin/admin';
import { AdminOpcoes } from './pages/admin-opcoes/admin-opcoes';
import { UsuariosAdmin } from './pages/usuarios-admin/usuarios-admin';
import { ExcluirUsuarios } from './pages/excluir-usuarios/excluir-usuarios';
import { DenunciasAdmin } from './pages/denuncias-admin/denuncias-admin';
import { LerDenuncia } from './pages/ler-denuncia/ler-denuncia';
import { Opcoes } from './pages/opcoes/opcoes';
import { ConfirmarSenha } from './pages/confirmar-senha/confirmar-senha';
import { AlterarNomeUsuario } from './pages/alterar-nome-usuario/alterar-nome-usuario';
import { AlterarSenha } from './pages/alterar-senha/alterar-senha';
import { Curtidas } from './pages/curtidas/curtidas';
import { Denuncia } from './pages/denuncia/denuncia';
import { Denunciar } from './pages/denunciar/denunciar';
import { ExcluirConta } from './pages/excluir-conta/excluir-conta';
import { MensagemExclusao } from './pages/mensagem-exclusao/mensagem-exclusao';
import { ContaExcluida } from './pages/conta-excluida/conta-excluida';
import { Contato } from './pages/contato/contato';
import { Especificidades } from './pages/especificidades/especificidades';
import { TextoEspecificidadeTea } from './pages/texto-especificidade-tea/texto-especificidade-tea';

export const routes: Routes = [
  {
    path: '',
    component: Inicio
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'cadastro',
    component: Cadastro
  },
  {
    path: 'sidebar',
    component: Sidebar,
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard]
  },
  { path: 'admin-opcoes',
    component: AdminOpcoes,
    canActivate: [authGuard]
  },
  { path: 'usuarios-admin',
    component: UsuariosAdmin,
    canActivate: [authGuard]
  },
  { path: 'excluir-usuarios',
    component: ExcluirUsuarios,
    canActivate: [authGuard]
  },
  { path: 'denuncias-admin',
    component: DenunciasAdmin,
    canActivate: [authGuard]
  },
  { path: 'ler-denuncia',
    component: LerDenuncia,
    canActivate: [authGuard]
  },
  { path: 'home',
    component: Home,
    canActivate: [authGuard]
  },
  {
    path: 'notificacoes',
    component: Notificacoes,
    canActivate: [authGuard]
  },
  { path: 'busca',
    component: Busca,
    canActivate: [authGuard]
  },
  {
    path: 'resultados-busca',
    component: ResultadosBusca,
    canActivate: [authGuard]
  },
  { path: 'resultados-nao-encontrados',
    component: ResultadosNaoEncontrados,
    canActivate: [authGuard]
  },
  { path: 'posts',
    component: Posts,
    canActivate: [authGuard]
  },
  { path: 'criar-post',
    component: CriarPost,
    canActivate: [authGuard]
  },
  { path: 'ver-post/:id',
    component: VerPost,
    canActivate: [authGuard]
  },
  { path: 'comentarios/:id',
    component: Comentarios,
    canActivate: [authGuard]
  },
  { path: 'escrever-comentarios/:id',
    component: EscreverComentarios,
    canActivate: [authGuard]
  },
  { 
    path: 'perfil',
    component: Perfil,
    canActivate: [authGuard]
  },
    {
    path: 'perfil-alheio/:id',
    component: PerfilAlheio,
    canActivate: [authGuard]
  },
  { path: 'amigos',
    component: Amigos,
    canActivate: [authGuard]
  },
  { path: 'seguidores',
    component: Seguidores,
    canActivate: [authGuard]
  },
  {
    path: 'opcoes',
    component: Opcoes,
    canActivate: [authGuard]
  },
  { path: 'confirmar-senha',
    component: ConfirmarSenha,
    canActivate: [authGuard]
  },
  { path: 'alterar-nome-usuario',
    component: AlterarNomeUsuario,
    canActivate: [authGuard]
  },
  { path: 'alterar-senha',
    component: AlterarSenha,
    canActivate: [authGuard]
  },
  { path: 'curtidas',
    component: Curtidas,
    canActivate: [authGuard]
  },
  { path: 'denuncia',
    component: Denuncia,
    canActivate: [authGuard]    
  },
  { path: 'denunciar',
    component: Denunciar,
    canActivate: [authGuard]
  },
  { path: 'excluir-conta',
    component: ExcluirConta,
    canActivate: [authGuard]
  },
  { path: 'mensagem-exclusao',
    component: MensagemExclusao,
    canActivate: [authGuard]
  },
  { path: 'conta-excluida',
    component: ContaExcluida,
    canActivate: [authGuard]
  },
  {
    path: 'contato',
    component: Contato,
    canActivate: [authGuard]
  },
  {
  path: 'especificidades',
  component: Especificidades,
  canActivate: [authGuard]
},
{
  path: 'texto-especificidade-tea',
  component: TextoEspecificidadeTea,
  canActivate: [authGuard]
}
];