# Imobilly - Supabase Database Schema

Execute todo o SQL abaixo no **SQL Editor** do Supabase.

---

## 1. Habilitar Extensões Necessárias

```sql
-- Habilitar extensão para UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

---

## 2. Tabela de Configurações do Site

```sql
-- Configurações gerais do site (logo, telefone, etc.)
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key VARCHAR(100) UNIQUE NOT NULL,
  value TEXT,
  type VARCHAR(50) DEFAULT 'text', -- text, image, json, boolean
  label VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inserir configurações padrão
INSERT INTO site_settings (key, value, type, label, description) VALUES
  ('site_name', 'Imobilly', 'text', 'Nome do Site', 'Nome exibido no título e cabeçalho'),
  ('site_logo', '/favicon.svg', 'image', 'Logo do Site', 'Logo principal do site'),
  ('site_logo_white', '/favicon.svg', 'image', 'Logo Branca', 'Logo para fundos escuros'),
  ('contact_phone', '(11) 99999-9999', 'text', 'Telefone Principal', 'Telefone de contato principal'),
  ('contact_whatsapp', '5511999999999', 'text', 'WhatsApp', 'Número do WhatsApp (apenas números com DDI)'),
  ('contact_email', 'contato@imobilly.com', 'text', 'E-mail de Contato', 'E-mail principal para contato'),
  ('address_street', 'Av. Paulista, 1000', 'text', 'Endereço', 'Endereço da empresa'),
  ('address_neighborhood', 'Bela Vista', 'text', 'Bairro', 'Bairro da empresa'),
  ('address_city', 'São Paulo', 'text', 'Cidade', 'Cidade da empresa'),
  ('address_state', 'SP', 'text', 'Estado', 'Estado da empresa'),
  ('address_zipcode', '01310-100', 'text', 'CEP', 'CEP da empresa'),
  ('business_hours', 'Segunda a Sexta: 9h às 18h | Sábado: 9h às 13h', 'text', 'Horário de Funcionamento', 'Horário de atendimento'),
  ('social_facebook', 'https://facebook.com/imobilly', 'text', 'Facebook', 'URL da página do Facebook'),
  ('social_instagram', 'https://instagram.com/imobilly', 'text', 'Instagram', 'URL do perfil do Instagram'),
  ('social_linkedin', 'https://linkedin.com/company/imobilly', 'text', 'LinkedIn', 'URL da página do LinkedIn'),
  ('social_youtube', '', 'text', 'YouTube', 'URL do canal do YouTube'),
  ('about_text', 'Há mais de 15 anos conectando pessoas aos imóveis de seus sonhos.', 'text', 'Texto Sobre', 'Texto resumido sobre a empresa'),
  ('footer_text', 'Imobilly - Seu portal imobiliário de confiança', 'text', 'Texto do Rodapé', 'Texto exibido no rodapé'),
  ('google_maps_url', 'https://maps.google.com', 'text', 'Google Maps URL', 'Link para localização no Google Maps'),
  ('primary_color', '#1A73E8', 'text', 'Cor Primária', 'Cor principal do tema');

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_site_settings_updated_at
    BEFORE UPDATE ON site_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

---

## 3. Tabela de Usuários/Perfis

```sql
-- Perfis de usuários (estende auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  avatar_url TEXT,
  role VARCHAR(50) DEFAULT 'user', -- admin, realtor, user
  phone VARCHAR(20),
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trigger para criar perfil automaticamente quando usuário se registra
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

---

## 4. Tabela de Corretores

```sql
CREATE TABLE realtors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  whatsapp VARCHAR(20),
  creci VARCHAR(50),
  bio TEXT,
  avatar_url TEXT,
  specialties TEXT[], -- Array de especialidades
  properties_count INTEGER DEFAULT 0,
  sales_count INTEGER DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 5.0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_realtors_active ON realtors(active);
CREATE INDEX idx_realtors_email ON realtors(email);

CREATE TRIGGER update_realtors_updated_at
    BEFORE UPDATE ON realtors
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

---

## 5. Tabela de Imóveis

```sql
-- Tipos de imóveis
CREATE TYPE property_type AS ENUM ('apartamento', 'casa', 'cobertura', 'terreno', 'comercial', 'rural');
CREATE TYPE property_purpose AS ENUM ('venda', 'aluguel');
CREATE TYPE property_status AS ENUM ('ativo', 'vendido', 'alugado', 'inativo');

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  type property_type NOT NULL,
  purpose property_purpose NOT NULL,
  status property_status DEFAULT 'ativo',
  
  -- Preços
  price DECIMAL(15,2) NOT NULL,
  condo_fee DECIMAL(10,2),
  iptu DECIMAL(10,2),
  
  -- Características
  area INTEGER NOT NULL,
  bedrooms INTEGER DEFAULT 0,
  suites INTEGER DEFAULT 0,
  bathrooms INTEGER DEFAULT 0,
  parking_spots INTEGER DEFAULT 0,
  
  -- Descrição
  description TEXT,
  
  -- Endereço
  address_street VARCHAR(255),
  address_number VARCHAR(20),
  address_complement VARCHAR(100),
  address_neighborhood VARCHAR(100),
  address_city VARCHAR(100) NOT NULL,
  address_state VARCHAR(2) NOT NULL,
  address_zipcode VARCHAR(10),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  
  -- Relacionamentos
  realtor_id UUID REFERENCES realtors(id) ON DELETE SET NULL,
  
  -- Comodidades (array de IDs)
  amenities TEXT[],
  
  -- Imagens (array de URLs)
  images TEXT[],
  
  -- Flags
  featured BOOLEAN DEFAULT false,
  
  -- Métricas
  views INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para busca
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_type ON properties(type);
CREATE INDEX idx_properties_purpose ON properties(purpose);
CREATE INDEX idx_properties_featured ON properties(featured);
CREATE INDEX idx_properties_city ON properties(address_city);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_bedrooms ON properties(bedrooms);
CREATE INDEX idx_properties_slug ON properties(slug);

-- Trigger para atualizar updated_at
CREATE TRIGGER update_properties_updated_at
    BEFORE UPDATE ON properties
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Função para gerar slug único
CREATE OR REPLACE FUNCTION generate_unique_slug()
RETURNS TRIGGER AS $$
DECLARE
    base_slug TEXT;
    new_slug TEXT;
    counter INTEGER := 0;
BEGIN
    -- Gerar slug base a partir do título
    base_slug := lower(regexp_replace(NEW.title, '[^a-zA-Z0-9]+', '-', 'g'));
    base_slug := trim(both '-' from base_slug);
    new_slug := base_slug;
    
    -- Verificar se slug já existe e adicionar contador se necessário
    WHILE EXISTS (SELECT 1 FROM properties WHERE slug = new_slug AND id != COALESCE(NEW.id, uuid_generate_v4())) LOOP
        counter := counter + 1;
        new_slug := base_slug || '-' || counter;
    END LOOP;
    
    NEW.slug := new_slug;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER generate_property_slug
    BEFORE INSERT OR UPDATE OF title ON properties
    FOR EACH ROW
    EXECUTE FUNCTION generate_unique_slug();
```

---

## 6. Tabela de Leads

```sql
CREATE TYPE lead_status AS ENUM ('novo', 'em-andamento', 'respondido', 'convertido', 'perdido');
CREATE TYPE lead_type AS ENUM ('visita', 'informacao', 'proposta', 'contato', 'anuncio');

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  message TEXT,
  
  -- Relacionamento com imóvel (opcional)
  property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
  property_title VARCHAR(255),
  
  -- Status e tipo
  status lead_status DEFAULT 'novo',
  type lead_type DEFAULT 'contato',
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_type ON leads(type);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);

CREATE TRIGGER update_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

---

## 7. Tabela de Posts do Blog

```sql
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  
  -- Autor
  author VARCHAR(255) DEFAULT 'Imobilly',
  author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  
  -- Categorização
  category VARCHAR(100),
  tags TEXT[],
  
  -- Status
  published BOOLEAN DEFAULT false,
  
  -- Métricas
  views INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_blog_posts_published ON blog_posts(published);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);

CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON blog_posts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Função para gerar slug único do blog
CREATE OR REPLACE FUNCTION generate_blog_slug()
RETURNS TRIGGER AS $$
DECLARE
    base_slug TEXT;
    new_slug TEXT;
    counter INTEGER := 0;
BEGIN
    base_slug := lower(regexp_replace(NEW.title, '[^a-zA-Z0-9]+', '-', 'g'));
    base_slug := trim(both '-' from base_slug);
    new_slug := base_slug;
    
    WHILE EXISTS (SELECT 1 FROM blog_posts WHERE slug = new_slug AND id != COALESCE(NEW.id, uuid_generate_v4())) LOOP
        counter := counter + 1;
        new_slug := base_slug || '-' || counter;
    END LOOP;
    
    NEW.slug := new_slug;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER generate_blog_post_slug
    BEFORE INSERT OR UPDATE OF title ON blog_posts
    FOR EACH ROW
    EXECUTE FUNCTION generate_blog_slug();
```

---

## 8. Tabela de Banners

```sql
CREATE TABLE banners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  subtitle TEXT,
  image TEXT NOT NULL,
  link VARCHAR(255),
  active BOOLEAN DEFAULT true,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_banners_active ON banners(active);
CREATE INDEX idx_banners_order ON banners("order");

CREATE TRIGGER update_banners_updated_at
    BEFORE UPDATE ON banners
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

---

## 9. Tabela de Favoritos

```sql
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, property_id)
);

CREATE INDEX idx_favorites_user ON favorites(user_id);
CREATE INDEX idx_favorites_property ON favorites(property_id);
```

---

## 10. Lista de Comodidades (Referência)

```sql
CREATE TABLE amenities (
  id VARCHAR(50) PRIMARY KEY,
  label VARCHAR(100) NOT NULL,
  icon VARCHAR(50)
);

INSERT INTO amenities (id, label, icon) VALUES
  ('piscina', 'Piscina', 'waves'),
  ('academia', 'Academia', 'dumbbell'),
  ('churrasqueira', 'Churrasqueira', 'flame'),
  ('salao-festas', 'Salão de Festas', 'party-popper'),
  ('playground', 'Playground', 'baby'),
  ('portaria-24h', 'Portaria 24h', 'shield-check'),
  ('elevador', 'Elevador', 'arrow-up-down'),
  ('gerador', 'Gerador', 'zap'),
  ('jardim', 'Jardim', 'flower-2'),
  ('quadra-tenis', 'Quadra de Tênis', 'circle-dot'),
  ('quadra-poliesportiva', 'Quadra Poliesportiva', 'dribbble'),
  ('spa', 'Spa', 'sparkles'),
  ('home-theater', 'Home Theater', 'tv'),
  ('heliponto', 'Heliponto', 'plane'),
  ('lavanderia', 'Lavanderia', 'shirt'),
  ('bicicletario', 'Bicicletário', 'bike'),
  ('pet-place', 'Pet Place', 'paw-print'),
  ('pet-friendly', 'Pet Friendly', 'heart'),
  ('rooftop', 'Rooftop', 'sun'),
  ('coworking', 'Coworking', 'laptop'),
  ('ar-condicionado', 'Ar Condicionado', 'wind'),
  ('estacionamento', 'Estacionamento', 'car'),
  ('auditorio', 'Auditório', 'presentation'),
  ('cafeteria', 'Cafeteria', 'coffee'),
  ('lago', 'Lago', 'droplets');
```

---

## 11. Row Level Security (RLS)

```sql
-- Habilitar RLS em todas as tabelas
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE realtors ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;

-- Função para verificar se usuário é admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() 
    AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Políticas para PROFILES
CREATE POLICY "Perfis públicos são visíveis para todos"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Usuários podem atualizar próprio perfil"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins podem fazer tudo em perfis"
  ON profiles FOR ALL
  USING (is_admin());

-- Políticas para REALTORS
CREATE POLICY "Corretores ativos são visíveis para todos"
  ON realtors FOR SELECT
  USING (active = true OR is_admin());

CREATE POLICY "Admins podem gerenciar corretores"
  ON realtors FOR ALL
  USING (is_admin());

-- Políticas para PROPERTIES
CREATE POLICY "Imóveis ativos são visíveis para todos"
  ON properties FOR SELECT
  USING (status = 'ativo' OR is_admin());

CREATE POLICY "Admins podem gerenciar imóveis"
  ON properties FOR ALL
  USING (is_admin());

-- Políticas para LEADS
CREATE POLICY "Qualquer um pode criar lead"
  ON leads FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins podem ver e gerenciar leads"
  ON leads FOR ALL
  USING (is_admin());

-- Políticas para BLOG_POSTS
CREATE POLICY "Posts publicados são visíveis para todos"
  ON blog_posts FOR SELECT
  USING (published = true OR is_admin());

CREATE POLICY "Admins podem gerenciar posts"
  ON blog_posts FOR ALL
  USING (is_admin());

-- Políticas para BANNERS
CREATE POLICY "Banners ativos são visíveis para todos"
  ON banners FOR SELECT
  USING (active = true OR is_admin());

CREATE POLICY "Admins podem gerenciar banners"
  ON banners FOR ALL
  USING (is_admin());

-- Políticas para FAVORITES
CREATE POLICY "Usuários podem ver próprios favoritos"
  ON favorites FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem gerenciar próprios favoritos"
  ON favorites FOR ALL
  USING (auth.uid() = user_id);

-- Políticas para SITE_SETTINGS
CREATE POLICY "Configurações são visíveis para todos"
  ON site_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins podem atualizar configurações"
  ON site_settings FOR UPDATE
  USING (is_admin());

-- Políticas para AMENITIES
CREATE POLICY "Comodidades são visíveis para todos"
  ON amenities FOR SELECT
  USING (true);
```

---

## 12. Storage Buckets

```sql
-- Criar buckets de storage (execute via SQL ou Dashboard)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('properties', 'properties', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
  ('avatars', 'avatars', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('banners', 'banners', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('blog', 'blog', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
  ('site', 'site', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']);

-- Políticas de Storage para PROPERTIES
CREATE POLICY "Imagens de imóveis são públicas"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'properties');

CREATE POLICY "Admins podem fazer upload de imagens de imóveis"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'properties' AND is_admin());

CREATE POLICY "Admins podem deletar imagens de imóveis"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'properties' AND is_admin());

-- Políticas de Storage para AVATARS
CREATE POLICY "Avatares são públicos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Usuários podem fazer upload do próprio avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Usuários podem deletar próprio avatar"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Políticas de Storage para BANNERS
CREATE POLICY "Banners são públicos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'banners');

CREATE POLICY "Admins podem gerenciar banners"
  ON storage.objects FOR ALL
  USING (bucket_id = 'banners' AND is_admin());

-- Políticas de Storage para BLOG
CREATE POLICY "Imagens do blog são públicas"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'blog');

CREATE POLICY "Admins podem gerenciar imagens do blog"
  ON storage.objects FOR ALL
  USING (bucket_id = 'blog' AND is_admin());

-- Políticas de Storage para SITE
CREATE POLICY "Arquivos do site são públicos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'site');

CREATE POLICY "Admins podem gerenciar arquivos do site"
  ON storage.objects FOR ALL
  USING (bucket_id = 'site' AND is_admin());
```

---

## 13. Criar Usuário Admin Inicial

```sql
-- IMPORTANTE: Execute este SQL DEPOIS de criar um usuário no Authentication do Supabase
-- Substitua 'SEU_USER_ID' pelo UUID do usuário criado e 'seu@email.com' pelo email

-- Primeiro, crie um usuário no Supabase Authentication (Dashboard > Authentication > Users > Add User)
-- Email: admin@imobilly.com
-- Password: admin123

-- Depois, execute este SQL para torná-lo admin:
UPDATE profiles 
SET role = 'admin', name = 'Administrador'
WHERE email = 'admin@imobilly.com';
```

---

## 14. Dados de Exemplo (Opcional)

```sql
-- Inserir corretor de exemplo
INSERT INTO realtors (name, email, phone, whatsapp, creci, bio, specialties, active)
VALUES (
  'Marina Santos',
  'marina@imobilly.com',
  '(11) 98765-4321',
  '5511987654321',
  'CRECI-SP 123456',
  'Especialista em imóveis de alto padrão com mais de 10 anos de experiência no mercado imobiliário.',
  ARRAY['Alto Padrão', 'Apartamentos', 'Casas'],
  true
);

-- Inserir banner de exemplo
INSERT INTO banners (title, subtitle, image, link, active, "order")
VALUES (
  'Realize o sonho da casa própria',
  'Condições especiais de financiamento',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=600&fit=crop',
  '/imoveis?purpose=venda',
  true,
  1
);
```

---

## 15. Função para Incrementar Views

```sql
-- Função para incrementar visualizações de imóveis
CREATE OR REPLACE FUNCTION increment_property_views(property_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE properties 
  SET views = views + 1 
  WHERE id = property_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para incrementar visualizações de posts
CREATE OR REPLACE FUNCTION increment_blog_views(post_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE blog_posts 
  SET views = views + 1 
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## Verificação Final

Após executar todos os scripts acima, verifique se:

1. ✅ Todas as tabelas foram criadas
2. ✅ Os índices estão funcionando
3. ✅ As políticas RLS estão ativas
4. ✅ Os buckets de storage foram criados
5. ✅ O usuário admin foi configurado

Para verificar as tabelas criadas:
```sql
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
```

Para verificar os buckets:
```sql
SELECT * FROM storage.buckets;
```
