# Brev.ly

O Brev.ly é um encurtador de links simples que permite criar URLs curtas, gerenciar os links criados, deletá-los, listar todas as URLs cadastradas, acompanhar a quantidade de acessos e exportar relatórios em CSV. Esta aplicação foi desenvolvida como projeto avaliativo para a pós-graduação da Rocketseat, servindo como ferramenta prática para estudo e teste das funcionalidades de front-end e back-end integradas.

>Como não há cadastro de usuários, cada navegador é identificado por um **UUID armazenado no localStorage**. Esse identificador garante que o usuário possa gerenciar seus próprios links sem precisar criar conta ou senha, mantendo a simplicidade da aplicação.

---

## Requisitos funcionais do front-end

- [x] Criar um link  
- [x] Não criar link com encurtamento mal formatado  
- [x] Não criar link com encurtamento já existente  
- [x] Deletar um link  
- [x] Obter URL original pelo encurtamento  
- [x] Listar todas as URLs cadastradas  
- [x] Incrementar quantidade de acessos de um link  
- [x] Baixar CSV com relatório dos links criados  

---

## Requisitos funcionais do back-end

- [x] Criar um link  
- [x] Não criar link com URL encurtada mal formatada  
- [x] Não criar link com URL encurtada já existente  
- [x] Deletar um link  
- [x] Obter URL original por meio da URL encurtada  
- [x] Listar todas as URLs cadastradas  
- [x] Incrementar quantidade de acessos de um link  
- [x] Exportar links criados em CSV  
- [x] CSV disponível via CDN (Amazon S3 ou Cloudflare R2)  
- [x] Nome do CSV aleatório e único  
- [x] Listagem de links performática  
- [x] CSV contém: URL original, URL encurtada, contagem de acessos e data de criação  

---

## Instalação e execução

### Front-end
Desenvolvido como uma aplicação SPA em React utilizando Vite, o front-end oferece uma interface responsiva e interativa para criação, gerenciamento e exportação de links, garantindo uma experiência fluida para usuários em desktop e dispositivos móveis.

1. Acesse a pasta do projeto
```bash
cd web
```
2. Instale as dependências
```bash
pnpm install
```
3. Configure as variáveis de ambiente
```ini
VITE_API_URL=http://localhost:3333
VITE_FRONTEND_URL=http://localhost:5173
```
4. Execução da aplicação
```bash
npm run dev
```

---

### Back-end
Construído em Node.js com Fastify e utilizando Drizzle ORM para acesso ao banco PostgreSQL, o back-end gerencia as operações de CRUD de links, controle de acessos, geração de arquivos CSV e integração com armazenamento em nuvem (Cloudflare R2).

1. Acessar a pasta do projeto
```bash
cd server
```

2. Instalar as dependências
```bash
pnpm install
```

3. Configurar as variáveis de ambiente. Para a exportação do CSV, será necessário gerar credenciais de API do Cloudflare R2. O projeto foi desenvolvido para funcionar com PostgreSQL.
```ini
# Application
PORT=3333

# Database
DATABASE_URL=""

# Cloudflare
CLOUDFLARE_ACCOUNT_ID=""
CLOUDFLARE_ACCESS_KEY_ID=""
CLOUDFLARE_SECRET_ACCESS_KEY=""
CLOUDFLARE_BUCKET="brevly"
CLOUDFLARE_PUBLIC_URL=""
```

4. Execute as migrations
```bash
pnpm run db:migrate
```

5. Para acesso local, inicialize a aplicação
```bash
pnpm run dev
```

Caso opte por enviar a aplicação para um servidor, será necessário gerar o build compilado e executar através de outro comando:
```bash
pnpm run build
pnpm run start
```

---

### DevOps (Docker)
O projeto inclui configuração para execução em Docker, permitindo a criação de imagens do servidor, conexão com banco PostgreSQL em containers isolados e fácil orquestração em redes Docker para desenvolvimento e testes locais.

1. Gere a imagem do back-end
```bash
docker build -t brevly:1.0 .
```

>Caso opte por executar o PostgreSQL também via Docker, é recomendado criar uma network dedicada que inclua tanto o container do banco de dados quanto o da aplicação. Isso garante comunicação adequada entre os containers e facilita a configuração de variáveis de ambiente e conexões internas.

>A imagem gerada pelo Dockerfile **contempla apenas a etapa de build da aplicação**. Para que o banco de dados esteja pronto para uso, é necessário executar as *migrations*. Isso pode ser feito manualmente dentro do container da aplicação, utilizando o comando ```bash npm run db:migrate:prod```. No futuro, esse processo pode ser automatizado em um *pipeline*, garantindo que as *migrations* sejam aplicadas sempre que a aplicação for implantada.