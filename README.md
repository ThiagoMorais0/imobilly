# Imobilly - Portal Imobiliário

Portal imobiliário moderno desenvolvido com Vue.js 3, Vite, Pinia e Vue Router.

![Imobilly](https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=400&fit=crop)

## Tecnologias

- **Vue.js 3** - Framework JavaScript progressivo (Composition API)
- **Vite** - Build tool ultrarrápido
- **Pinia** - Gerenciamento de estado
- **Vue Router** - Roteamento SPA
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide Vue** - Ícones modernos
- **Maska** - Máscaras de input
- **Swiper** - Carrossel de imagens

## Funcionalidades

### Páginas Públicas
- **Home** - Hero com busca rápida, destaques, seções informativas
- **Listagem de Imóveis** - Filtros avançados, paginação, skeleton loading
- **Detalhes do Imóvel** - Galeria, características, mapa, agendamento
- **Sobre** - História, missão, valores da empresa
- **Corretores** - Equipe de corretores com contato
- **Blog** - Artigos e dicas do mercado imobiliário
- **Contato** - Formulário de contato com validação
- **Anuncie** - Formulário multi-step para anunciar imóveis
- **Favoritos** - Imóveis salvos (localStorage)

### Painel Administrativo
- **Dashboard** - KPIs, gráficos, atividades recentes
- **Gestão de Imóveis** - CRUD completo com upload de fotos
- **Leads** - Gerenciamento de contatos recebidos
- **Blog** - Criação e edição de posts
- **Corretores** - Cadastro da equipe
- **Banners** - Gestão de banners do site

### Recursos
- Design responsivo (mobile-first)
- Tema claro com tons azulados (#1A73E8, #4FA3FF, #E3F1FF)
- Animações e transições suaves
- Máscaras de input (preço, CEP, telefone)
- Compartilhamento social
- Sistema de favoritos
- Toast notifications
- Modais de confirmação

## Instalação

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## Estrutura do Projeto

```
src/
├── assets/
│   └── css/
│       └── main.css          # Estilos globais + Tailwind
├── components/
│   ├── layout/               # Navbar, Footer, Layouts
│   ├── property/             # Cards de imóveis
│   └── ui/                   # Componentes reutilizáveis
├── composables/              # Composables Vue
│   ├── useFormat.js          # Formatação de dados
│   ├── useShare.js           # Compartilhamento social
│   └── useToast.js           # Sistema de notificações
├── data/
│   └── mockData.js           # Dados mockados
├── router/
│   └── index.js              # Configuração de rotas
├── stores/                   # Stores Pinia
│   ├── auth.js               # Autenticação
│   ├── properties.js         # Imóveis
│   ├── favorites.js          # Favoritos
│   ├── realtors.js           # Corretores
│   ├── leads.js              # Leads
│   ├── blog.js               # Blog
│   └── banners.js            # Banners
└── views/
    ├── public/               # Páginas públicas
    └── admin/                # Painel administrativo
```

## Integração com Supabase

O projeto está **100% integrado** com Supabase (PostgreSQL + Auth + Storage).

### Configuração

1. Crie uma conta no [Supabase](https://supabase.com)
2. Crie um novo projeto
3. Execute o schema SQL em `supabase-schema.md` no SQL Editor
4. Configure as variáveis de ambiente no arquivo `.env`:

```bash
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

### Criar Usuário Admin

1. Vá em **Authentication > Users > Add User**
2. Crie um usuário com email e senha
3. Execute no SQL Editor:
```sql
UPDATE profiles 
SET role = 'admin', name = 'Administrador'
WHERE email = 'seu@email.com';
```

### Storage Buckets

Os seguintes buckets são criados automaticamente pelo schema:
- `properties` - Imagens de imóveis
- `avatars` - Fotos de corretores
- `banners` - Imagens de banners
- `blog` - Imagens do blog
- `site` - Logo e arquivos do site

## Credenciais de Admin

Após configurar o Supabase, crie um usuário administrador seguindo as instruções acima.

## Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run preview` - Preview da build de produção

## Licença

Este projeto está sob a licença MIT.

---

Desenvolvido com ❤️ usando Vue.js 3
