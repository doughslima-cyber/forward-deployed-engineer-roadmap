<p align="center">
    <img alt="Forward Deployed Engineer Roadmap" src="assets/banner.png">
</p>

# Roadmap de Forward Deployed Engineer

> Roadmap de Forward Deployed Engineer: um roteiro passo a passo para se tornar um Forward Deployed Engineer (FDE) em IA, com um artigo para cada tópico

> **Sobre esta tradução:** este documento é uma tradução para o português do Brasil do [Forward Deployed Engineer Roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap), criado por Amit Shekhar / [Outcome School](https://outcomeschool.com) e distribuído sob a Apache License 2.0. O texto foi traduzido e adaptado; o original está em inglês no arquivo [README.md](README.md). Os títulos dos artigos foram traduzidos para facilitar a navegação, mas **os artigos e vídeos com link continuam em inglês** e pertencem aos seus autores. Esta tradução não é oficial nem endossada pela Outcome School.

## Sumário

- [Quem é um Forward Deployed Engineer?](#quem-é-um-forward-deployed-engineer)
- [O ciclo de um engajamento de FDE](#o-ciclo-de-um-engajamento-de-fde)
- [Como usar este roadmap](#como-usar-este-roadmap)
- [Etapa 0: O que você precisa saber](#etapa-0-o-que-você-precisa-saber)
- [Etapa 1: Fundamentos de IA e Machine Learning](#etapa-1-fundamentos-de-ia-e-machine-learning)
- [Etapa 2: Como os LLMs funcionam](#etapa-2-como-os-llms-funcionam)
- [Etapa 3: Escolhendo o modelo certo para o cliente](#etapa-3-escolhendo-o-modelo-certo-para-o-cliente)
- [Etapa 4: Engenharia de prompt e engenharia de contexto](#etapa-4-engenharia-de-prompt-e-engenharia-de-contexto)
- [Etapa 5: RAG sobre os dados do cliente](#etapa-5-rag-sobre-os-dados-do-cliente)
- [Etapa 6: Agentes de IA e integração com ferramentas](#etapa-6-agentes-de-ia-e-integração-com-ferramentas)
- [Etapa 7: Engenharia agêntica e desenvolvimento rápido com agentes de código](#etapa-7-engenharia-agêntica-e-desenvolvimento-rápido-com-agentes-de-código)
- [Etapa 8: Avaliação e observabilidade: provando valor para o cliente](#etapa-8-avaliação-e-observabilidade-provando-valor-para-o-cliente)
- [Etapa 9: Segurança, proteção e confiança em IA](#etapa-9-segurança-proteção-e-confiança-em-ia)
- [Etapa 10: Latência e custo em produção](#etapa-10-latência-e-custo-em-produção)
- [Etapa 11: Fine-tuning e personalização de modelos](#etapa-11-fine-tuning-e-personalização-de-modelos)
- [Etapa 12: Design de sistemas de IA e infraestrutura](#etapa-12-design-de-sistemas-de-ia-e-infraestrutura)
- [Etapa 13: Caso de uso real: agente de voz com IA em tempo real](#etapa-13-caso-de-uso-real-agente-de-voz-com-ia-em-tempo-real)
- [Etapa 14: Preparação para entrevistas de Forward Deployed Engineer](#etapa-14-preparação-para-entrevistas-de-forward-deployed-engineer)

### Criado e mantido pelo **fundador** da [Outcome School](https://outcomeschool.com): Amit Shekhar

### Siga Amit Shekhar

- [X/Twitter](https://twitter.com/amitiitbhu)
- [LinkedIn](https://www.linkedin.com/in/amit-shekhar-iitbhu)
- [GitHub](https://github.com/amitshekhariitbhu)

### Siga a Outcome School

- [YouTube](https://youtube.com/@OutcomeSchool)
- [X/Twitter](https://x.com/outcome_school)
- [LinkedIn](https://www.linkedin.com/company/outcomeschool)
- [GitHub](https://github.com/OutcomeSchool)

## Amit Shekhar dá aulas na Outcome School

- [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning)

---

> **Nota: este roadmap continuará sendo atualizado com novos tópicos e artigos.**

---

### Quem é um Forward Deployed Engineer?

Um Forward Deployed Engineer (FDE) é um engenheiro de software que trabalha diretamente com o cliente para levar um produto de IA de uma demonstração a um sistema funcionando em produção, dentro dos sistemas, dados e fluxos de trabalho reais do cliente.

Um AI Engineer, na maior parte do tempo, constrói o produto. Um FDE faz o produto funcionar para um cliente específico e depois leva o que aprendeu de volta para o time de produto.

Em palavras simples, um FDE é:

- **Um engenheiro:** escreve código de produção, constrói pipelines de RAG e agentes, integra APIs e entrega.
- **Alguém que encontra o problema:** senta com o cliente, entende o problema de negócio de verdade e transforma um pedido vago numa definição clara do que é "pronto".
- **Alguém que constrói confiança:** prova com avaliações e números que o sistema funciona, mantém tudo seguro e explica os trade-offs tanto para engenheiros quanto para líderes de negócio.

É por isso que um FDE precisa mais de amplitude do que de profundidade. Precisamos saber o suficiente sobre LLMs, RAG, agentes, avaliação, inferência, segurança e design de sistemas para tomar a decisão certa rapidamente, na frente do cliente.

### O ciclo de um engajamento de FDE

Quase todo engajamento de FDE segue o mesmo caminho. Este roadmap está organizado na mesma ordem.

| Fase | O que o FDE faz | Etapas deste roadmap |
| --- | --- | --- |
| Descobrir | Entender o problema do cliente e definir como é o sucesso | Etapa 0 |
| Conhecer as ferramentas | Saber o que a IA consegue e não consegue fazer, e por quê | Etapas 1, 2 e 3 |
| Prototipar | Construir uma demo funcional sobre os dados do cliente em dias, não em meses | Etapas 4, 5, 6 e 7 |
| Provar valor | Medir a qualidade com avaliações e mostrar os números | Etapa 8 |
| Robustecer | Tornar o sistema seguro, protegido, rápido e acessível em custo | Etapas 9, 10 e 11 |
| Implantar | Desenhar o sistema completo e escolher onde ele vai rodar | Etapa 12 |
| Entregar um caso real | Ver todas as ideias se juntarem num único sistema em produção | Etapa 13 |

### Como usar este roadmap

Este roadmap foi pensado para que qualquer pessoa consiga segui-lo na ordem indicada, mesmo sem nenhuma experiência prévia em IA.

- Siga as etapas na ordem. Cada etapa se apoia na anterior.
- Dentro de cada etapa, leia os artigos na ordem indicada. Cada artigo explica um conceito em palavras simples, com exemplos.
- Sempre que houver um vídeo sobre o mesmo tema, ele aparece logo abaixo do artigo. Leia o artigo e depois assista ao vídeo, ou o contrário.
- Ao fim de cada etapa, pergunte a si mesmo: "Se um cliente me perguntasse sobre isso amanhã, eu conseguiria explicar e tomar uma decisão?" Se a resposta for sim, siga em frente.
- Todos os artigos são gratuitos e escritos para iniciantes. Sem jargão. Sem pressupostos.

Os artigos e vídeos estão em inglês.

Vamos começar.

### Etapa 0: O que você precisa saber

Antes de entrar nos detalhes, precisamos conhecer as seis palavras que aparecem em toda conversa sobre engenharia de IA:

- LLM
- RAG
- MCP
- Agente
- Fine-tuning
- Quantização

Aprenda sobre as seis num único vídeo: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk) (Vídeo)

Como FDE, essas seis palavras vão aparecer já na primeira reunião com o cliente. Os clientes vão perguntar: "Devemos usar RAG ou fine-tuning?", "Um agente consegue fazer isso por nós?", "Dá para rodar o modelo nos nossos próprios servidores?". Agora temos a visão geral. Nas próximas etapas, vamos aprender cada um desses temas a fundo, um conceito por vez, para responder a essas perguntas com segurança.

### Etapa 1: Fundamentos de IA e Machine Learning

Nesta etapa, vamos aprender os fundamentos de Machine Learning que todo FDE precisa conhecer para conversar com times de dados, entender os dados do cliente e medir se um modelo é bom ou ruim. Vamos manter o foco no que é prático.

- [O que é Machine Learning?](https://outcomeschool.com/blog/machine-learning)
- [Aprendizado supervisionado vs. não supervisionado](https://outcomeschool.com/blog/supervised-vs-unsupervised-learning)
- [O que é Feature Engineering em Machine Learning?](https://outcomeschool.com/blog/feature-engineering)
- [Feature Engineering em Machine Learning](https://www.youtube.com/watch?v=QLlywrWuXag) (Vídeo)
- [O que é One-hot Encoding em Machine Learning?](https://outcomeschool.com/blog/one-hot-encoding)
- [One-hot Encoding em Machine Learning](https://www.youtube.com/watch?v=6AmedU5i9go) (Vídeo)
- [Por que dividimos os dados em conjuntos de treino, validação e teste?](https://outcomeschool.com/blog/train-validation-test-split)
- [Como funciona o trade-off entre viés e variância?](https://outcomeschool.com/blog/bias-variance-tradeoff)
- [O que são época, batch, tamanho de batch e iteração em Machine Learning?](https://outcomeschool.com/blog/epoch-batch-and-iteration)
- [Época, batch, tamanho de batch e iteração](https://www.youtube.com/watch?v=NFLlXE-6vno) (Vídeo)
- [Como funciona uma matriz de confusão?](https://outcomeschool.com/blog/confusion-matrix)
- [Precisão vs. revocação (precision vs. recall)](https://outcomeschool.com/blog/precision-vs-recall)
- [O que é uma rede neural e como ela funciona?](https://outcomeschool.com/blog/neural-network)
- [O que são funções de ativação em redes neurais? Sigmoid, Tanh, ReLU e Softmax explicadas](https://outcomeschool.com/blog/activation-functions)
- [O que é a função Softmax e como ela funciona?](https://outcomeschool.com/blog/softmax-function)
- [Função de ativação Softmax em Machine Learning](https://www.youtube.com/watch?v=2Zx6x01WwWM) (Vídeo)
- [O que são logits em Machine Learning?](https://outcomeschool.com/blog/logits-in-machine-learning)
- [Como funciona o gradiente descendente?](https://outcomeschool.com/blog/math-behind-gradient-descent)
- [O que é aprendizado por reforço?](https://outcomeschool.com/blog/reinforcement-learning)

### Etapa 2: Como os LLMs funcionam

Nesta etapa, vamos aprender como um LLM funciona por dentro, como ele gera texto e onde ele falha. Um FDE precisa saber explicar a um cliente por que o modelo alucinou, por que esqueceu algo num documento longo e por que as respostas demoram.

- [O que é IA generativa?](https://outcomeschool.com/blog/what-is-generative-ai)
- [Como funciona um LLM?](https://outcomeschool.com/blog/large-language-model-llm)
- [O que são modelos autorregressivos?](https://outcomeschool.com/blog/autoregressive-models)
- [Como funciona o pré-treinamento?](https://outcomeschool.com/blog/llm-pretraining)
- [Tokenização em LLMs](https://outcomeschool.com/blog/tokenization-in-llms)
- [Tokenização em Large Language Models (LLMs)](https://www.youtube.com/watch?v=sK2s9I84EVI) (Vídeo)
- [O que é Byte Pair Encoding (BPE) em LLMs?](https://outcomeschool.com/blog/bpe-in-llms)
- [O que são embeddings?](https://outcomeschool.com/blog/what-are-embeddings)
- [Embeddings em Machine Learning](https://www.youtube.com/watch?v=LedXW6xl21s) (Vídeo)
- [Como funciona a similaridade de cosseno?](https://outcomeschool.com/blog/cosine-similarity)
- [Como funciona a arquitetura Transformer?](https://outcomeschool.com/blog/decoding-transformer-architecture)
- [O que é self-attention em Transformers?](https://outcomeschool.com/blog/self-attention-in-transformers)
- [A evolução da arquitetura dos LLMs](https://outcomeschool.com/blog/evolution-of-llm-architecture)
- [Qual a diferença entre decodificação gulosa (greedy) e beam search?](https://outcomeschool.com/blog/greedy-decoding-vs-beam-search)
- [Como a temperatura controla a saída de um LLM?](https://outcomeschool.com/blog/how-does-temperature-control-llm-output)
- [Como funcionam as amostragens Top-k e Top-p?](https://outcomeschool.com/blog/how-do-top-k-and-top-p-sampling-work)
- [Stop tokens em LLMs](https://outcomeschool.com/blog/stop-tokens-in-llms)
- [O que são log-probabilidades (logprobs) em LLMs?](https://outcomeschool.com/blog/logprobs-in-llms)
- [Como funciona o streaming de tokens?](https://outcomeschool.com/blog/how-does-token-streaming-work)
- [Como funciona a janela de contexto?](https://outcomeschool.com/blog/context-window)
- [Por que a janela de contexto dos LLMs é limitada?](https://www.youtube.com/watch?v=CGIhxIaOg3M) (Vídeo)
- [O que é o problema "Lost in the Middle" em LLMs?](https://outcomeschool.com/blog/lost-in-the-middle-problem-in-llms)
- [Por que os LLMs alucinam? A explicação no nível dos tokens](https://outcomeschool.com/blog/why-do-llms-hallucinate-the-token-level-explanation)

### Etapa 3: Escolhendo o modelo certo para o cliente

Nesta etapa, vamos aprender que não existe um único melhor modelo. A escolha certa depende da tarefa do cliente, do orçamento, das necessidades de latência e de para onde os dados dele podem ir. Vamos conhecer os tipos de modelo e como escolher entre eles.

- [O que são Small Language Models (SLMs)?](https://outcomeschool.com/blog/small-language-models-slms)
- [O que são Large Reasoning Models (LRMs)?](https://outcomeschool.com/blog/large-reasoning-models)
- [O que é Mixture of Experts (MoE)?](https://outcomeschool.com/blog/mixture-of-experts)
- [O que é IA multimodal?](https://outcomeschool.com/blog/multimodal-ai)
- [Como funciona um Vision-Language Model (VLM)?](https://outcomeschool.com/blog/vision-language-model-vlm)
- [O que é roteamento de LLMs? Como enviar cada consulta para o LLM certo](https://outcomeschool.com/blog/llm-routing)

### Etapa 4: Engenharia de prompt e engenharia de contexto

Nesta etapa, vamos aprender o jeito mais rápido e barato de melhorar os resultados para um cliente: dar ao modelo instruções melhores e um contexto melhor. Na maioria dos engajamentos de FDE, é daqui que vem a primeira grande vitória.

- [Como funciona a engenharia de prompt?](https://outcomeschool.com/blog/prompt-engineering)
- [Como funciona o system prompt?](https://outcomeschool.com/blog/system-prompt)
- [Como funciona o aprendizado em contexto (in-context learning)?](https://outcomeschool.com/blog/in-context-learning)
- [Como funciona o prompting com Chain-of-Thought (CoT)?](https://outcomeschool.com/blog/how-does-chain-of-thought-prompting-work)
- [Como funciona o prompting com autoconsistência (self-consistency)?](https://outcomeschool.com/blog/self-consistency-prompting)
- [Como funciona o encadeamento de prompts (prompt chaining)?](https://outcomeschool.com/blog/how-does-prompt-chaining-work)
- [Como funciona o Tree of Thoughts?](https://outcomeschool.com/blog/how-does-tree-of-thoughts-work)
- [O que é engenharia de contexto?](https://outcomeschool.com/blog/context-engineering)
- [Como funciona a compactação de contexto?](https://outcomeschool.com/blog/how-does-context-compaction-work)
- [Como funciona o cache de prompt?](https://outcomeschool.com/blog/how-does-prompt-caching-work)

### Etapa 5: RAG sobre os dados do cliente

Nesta etapa, vamos aprender a fazer um LLM responder perguntas a partir dos próprios documentos, chamados, wikis e bancos de dados do cliente. RAG é o que um FDE mais constrói, então vamos do básico da busca vetorial até técnicas avançadas de recuperação.

Se quiser uma introdução rápida a RAG antes de começar, assista: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk) (Vídeo)

- [Como funciona o RAG?](https://outcomeschool.com/blog/retrieval-augmented-generation-rag)
- [Como funciona um modelo de embedding?](https://outcomeschool.com/blog/embedding-model)
- [Como funciona um banco de dados vetorial?](https://outcomeschool.com/blog/how-does-a-vector-database-work)
- [Como funciona a busca por vizinhos mais próximos aproximada (ANN)?](https://outcomeschool.com/blog/how-does-approximate-nearest-neighbor-ann-search-work)
- [Como funciona o HNSW?](https://outcomeschool.com/blog/hierarchical-navigable-small-world-hnsw)
- [Como funciona a busca semântica?](https://outcomeschool.com/blog/how-does-semantic-search-work)
- [Como funciona um índice invertido?](https://outcomeschool.com/blog/inverted-index)
- [Como funciona o BM25?](https://outcomeschool.com/blog/bm25)
- [Qual a diferença entre embeddings esparsos e densos?](https://outcomeschool.com/blog/sparse-vs-dense-embeddings)
- [Como funciona a busca híbrida?](https://outcomeschool.com/blog/how-does-hybrid-search-work)
- [Como funciona um reranker?](https://outcomeschool.com/blog/how-does-a-reranker-work)
- [Como funciona o OCR com deep learning?](https://outcomeschool.com/blog/optical-character-recognition-ocr)
- [Como dividir documentos para RAG? Estratégias de chunking explicadas](https://outcomeschool.com/blog/chunking-strategies-for-rag)
- [Como funciona a recuperação contextual (contextual retrieval)?](https://outcomeschool.com/blog/how-does-contextual-retrieval-work)
- [Como funciona o HyDE em RAG?](https://outcomeschool.com/blog/how-does-hyde-work)
- [Como funcionam a reescrita de consultas e a recuperação com múltiplas consultas?](https://outcomeschool.com/blog/how-do-query-rewriting-and-multi-query-retrieval-work)
- [O que é ColBERT? Recuperação com late interaction explicada](https://outcomeschool.com/blog/decoding-colbert)
- [Como funcionam os embeddings de imagem?](https://outcomeschool.com/blog/how-do-image-embeddings-work)
- [Como funciona um cache de embeddings?](https://outcomeschool.com/blog/how-does-an-embedding-cache-work)
- [Como funciona o cache semântico?](https://outcomeschool.com/blog/how-does-semantic-caching-work)
- [O que é RAG agêntico?](https://outcomeschool.com/blog/agentic-rag)
- [RAG agêntico explicado](https://www.youtube.com/watch?v=6nSegpuWJVw) (Vídeo)
- [O que é GraphRAG? Como grafos de conhecimento melhoram o RAG](https://outcomeschool.com/blog/graphrag)
- [O que é RAG sem vetores? RAG sem embeddings nem banco de dados vetorial](https://outcomeschool.com/blog/vectorless-rag)

### Etapa 6: Agentes de IA e integração com ferramentas

Nesta etapa, vamos aprender como um LLM deixa de só responder perguntas e passa a de fato trabalhar dentro dos sistemas do cliente: chamando as APIs dele, lendo as ferramentas dele e concluindo tarefas de várias etapas. Vamos começar com um único agente e avançar para sistemas em que vários agentes trabalham juntos.

- [O que é um agente de IA? Como ele funciona](https://outcomeschool.com/blog/ai-agent)
- [Como funciona o function calling em LLMs?](https://outcomeschool.com/blog/how-does-function-calling-work-in-llms)
- [Como funciona a decodificação restrita (constrained decoding)?](https://outcomeschool.com/blog/constrained-decoding)
- [O que é o loop de um agente de IA?](https://outcomeschool.com/blog/ai-agent-loop)
- [O que é um agente ReAct?](https://outcomeschool.com/blog/react-agent)
- [O que é um agente Plan-and-Execute?](https://outcomeschool.com/blog/plan-and-execute-agent)
- [O que é um agente de reflexão (Reflection Agent)?](https://outcomeschool.com/blog/reflection-agent)
- [Como funcionam os agentes com humano no loop (human-in-the-loop)?](https://outcomeschool.com/blog/human-in-the-loop-agents)
- [Como funciona a memória de um agente de IA?](https://outcomeschool.com/blog/ai-agent-memory)
- [Como o ChatGPT se lembra de você?](https://outcomeschool.com/blog/how-does-chatgpt-remember-you)
- [O que é MCP (Model Context Protocol)?](https://outcomeschool.com/blog/what-is-mcp-model-context-protocol)
- [O que são Agent Skills?](https://outcomeschool.com/blog/what-are-agent-skills)
- [O que é OKF (Open Knowledge Format)?](https://outcomeschool.com/blog/what-is-okf-open-knowledge-format)
- [O que são sistemas multiagentes?](https://outcomeschool.com/blog/multi-agent-systems)
- [O que são subagentes de IA?](https://outcomeschool.com/blog/ai-subagents)
- [Como os agentes de IA se comunicam](https://outcomeschool.com/blog/how-ai-agents-communicate)
- [Como funciona o protocolo Agent-to-Agent (A2A)?](https://outcomeschool.com/blog/agent-to-agent-protocol-a2a)
- [O que é orquestração de IA?](https://outcomeschool.com/blog/ai-orchestration)
- [Como funcionam os agentes que usam o computador (computer-use)?](https://outcomeschool.com/blog/how-do-computer-use-agents-work)
- [Como funcionam os agentes de navegador?](https://outcomeschool.com/blog/how-do-browser-agents-work)
- [Como funciona um agente de pesquisa aprofundada (deep research)?](https://outcomeschool.com/blog/deep-research-agent)

### Etapa 7: Engenharia agêntica e desenvolvimento rápido com agentes de código

Nesta etapa, vamos aprender as práticas de engenharia para construir agentes confiáveis, os frameworks que vamos encontrar nos clientes e como funcionam os agentes de código. Espera-se que um FDE entregue um protótipo funcional em dias, e os agentes de código são uma parte importante de como isso acontece.

- [O que é Harness Engineering?](https://outcomeschool.com/blog/harness-engineering-in-ai)
- [O que é Loop Engineering?](https://outcomeschool.com/blog/what-is-loop-engineering)
- [O que é Graph Engineering?](https://outcomeschool.com/blog/what-is-graph-engineering)
- [Como funciona o LangChain?](https://outcomeschool.com/blog/how-does-langchain-work)
- [Como funciona o LangGraph?](https://outcomeschool.com/blog/how-does-langgraph-work)
- [Como funciona o Claude Code?](https://outcomeschool.com/blog/how-does-claude-code-work)
- [Como funciona o Cursor?](https://outcomeschool.com/blog/how-does-cursor-work)

### Etapa 8: Avaliação e observabilidade: provando valor para o cliente

Nesta etapa, vamos aprender a medir se o nosso sistema está realmente fazendo um bom trabalho e como ver o que ele está fazendo em produção. Para um FDE, avaliações (evals) não são opcionais. É com elas que provamos valor, detectamos regressões e conseguimos o aval do cliente para entrar em produção.

- [O que é avaliação de LLMs? Métricas, benchmarks e métodos explicados](https://outcomeschool.com/blog/llm-evaluation)
- [O que é LLM como juiz (LLM as a Judge)?](https://outcomeschool.com/blog/llm-as-a-judge)
- [Como avaliar um sistema de RAG?](https://outcomeschool.com/blog/rag-evaluation)
- [Como avaliar agentes de IA? Métricas, métodos e boas práticas](https://outcomeschool.com/blog/ai-agent-evaluation)
- [O que é observabilidade de agentes de IA? Traces, spans e métricas explicados](https://outcomeschool.com/blog/ai-agent-observability)
- [Qual a diferença entre data drift e concept drift?](https://outcomeschool.com/blog/data-drift-vs-concept-drift)

### Etapa 9: Segurança, proteção e confiança em IA

Nesta etapa, vamos aprender a manter um sistema de IA seguro dentro do ambiente do cliente. Clientes corporativos se importam muito com isso: o que o modelo pode dizer, o que ele pode fazer e como atacantes podem tentar quebrá-lo.

- [Como funcionam os guardrails de LLMs?](https://outcomeschool.com/blog/how-do-llm-guardrails-work)
- [O que é prompt injection em LLMs e como nos defendemos?](https://outcomeschool.com/blog/prompt-injection-in-llms)
- [O que é jailbreak em LLMs?](https://outcomeschool.com/blog/jailbreaking-in-llms)
- [O que é envenenamento de dados (data poisoning) em IA?](https://outcomeschool.com/blog/data-poisoning)
- [Como funciona a marca d'água (watermarking) em LLMs?](https://outcomeschool.com/blog/how-does-llm-watermarking-work)

### Etapa 10: Latência e custo em produção

Nesta etapa, vamos aprender a deixar os LLMs mais rápidos e mais baratos de rodar. Uma demo que leva 10 segundos por resposta ou custa caro demais por usuário nunca chega à produção. Vamos aprender o que acontece durante a inferência, as técnicas que a aceleram e os motores de serving que um cliente pode rodar nos próprios servidores.

- [Otimização de inferência de LLMs](https://outcomeschool.com/blog/llm-inference-optimization)
- [Otimização de inferência de LLMs](https://www.youtube.com/watch?v=jV2sCj4lHYk) (Vídeo)
- [Prefill vs. decode: otimização de inferência de LLMs](https://outcomeschool.com/blog/prefill-vs-decode-llm-inference-optimization)
- [O problema da latência do primeiro token em LLMs](https://www.youtube.com/watch?v=XD8DD4cEHu0) (Vídeo)
- [Como um LLM usa a memória da GPU?](https://outcomeschool.com/blog/llm-gpu-memory)
- [O que é KV cache em LLMs?](https://outcomeschool.com/blog/kv-cache-in-llms)
- [O que é Paged Attention em LLMs?](https://outcomeschool.com/blog/paged-attention-in-llms)
- [O que é continuous batching em LLMs?](https://outcomeschool.com/blog/continuous-batching-in-llms)
- [O que é decodificação especulativa?](https://outcomeschool.com/blog/speculative-decoding)
- [O que é a desagregação entre prefill e decode na inferência de LLMs?](https://outcomeschool.com/blog/prefill-decode-disaggregation)
- [Como funciona a quantização de modelos?](https://outcomeschool.com/blog/how-does-model-quantization-work)
- [Como funciona o GGUF?](https://outcomeschool.com/blog/how-does-gguf-work)
- [Como o llama.cpp roda LLMs em hardware comum?](https://outcomeschool.com/blog/how-does-llama-cpp-run-llms-on-everyday-hardware)
- [Como funciona o Ollama?](https://outcomeschool.com/blog/how-does-ollama-work)
- [Como funciona o vLLM?](https://outcomeschool.com/blog/how-does-vllm-work)
- [Como funciona o SGLang?](https://outcomeschool.com/blog/how-does-sglang-work)
- [Como funciona o TensorRT-LLM?](https://outcomeschool.com/blog/how-does-tensorrt-llm-work)

### Etapa 11: Fine-tuning e personalização de modelos

Nesta etapa, vamos aprender o que fazer quando prompting e RAG não bastam: quando o cliente precisa de um estilo, formato ou comportamento específico do domínio, ou quer um modelo menor e mais barato que se equipare a um maior. Um FDE precisa saber quando o fine-tuning é a escolha certa e quando não é.

- [Como funciona o fine-tuning?](https://outcomeschool.com/blog/how-does-fine-tuning-work)
- [Como funciona o instruction tuning?](https://outcomeschool.com/blog/instruction-tuning)
- [O que é LoRA (Low-Rank Adaptation)?](https://outcomeschool.com/blog/lora-low-rank-adaptation-of-llms)
- [Como o QLoRA faz fine-tuning numa única GPU?](https://outcomeschool.com/blog/quantized-low-rank-adaptation-qlora)
- [Como funciona o prefix tuning?](https://outcomeschool.com/blog/how-does-prefix-tuning-work)
- [Como funciona a destilação de conhecimento?](https://outcomeschool.com/blog/how-does-knowledge-distillation-work)
- [O que é aprendizado contínuo em LLMs? Resolvendo o esquecimento catastrófico](https://outcomeschool.com/blog/continual-learning-in-llms)
- [O que é RLHF? Aprendizado por reforço com feedback humano explicado](https://outcomeschool.com/blog/reinforcement-learning-from-human-feedback-rlhf)
- [O que é Direct Preference Optimization (DPO)?](https://outcomeschool.com/blog/direct-preference-optimization-dpo)

### Etapa 12: Design de sistemas de IA e infraestrutura

Nesta etapa, vamos aprender a desenhar um sistema de IA completo, de ponta a ponta, e onde rodá-lo. Um FDE precisa conseguir sentar com os arquitetos do cliente, desenhar o sistema inteiro num quadro branco e orientar sobre onde ele deve rodar: na nuvem, nas GPUs do próprio cliente ou no dispositivo.

Aprenda design de sistemas de IA passo a passo: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)

- [Como funciona o serving de modelos?](https://outcomeschool.com/blog/model-serving)
- [Como funciona um LLM Gateway?](https://outcomeschool.com/blog/llm-gateway)
- [Como uma GPU funciona para deep learning?](https://outcomeschool.com/blog/how-does-a-gpu-work-for-deep-learning)
- [Como funcionam os kernels CUDA?](https://outcomeschool.com/blog/how-do-cuda-kernels-work)
- [Como funciona uma TPU do Google?](https://outcomeschool.com/blog/how-does-a-google-tpu-work)
- [Como funciona uma LPU?](https://outcomeschool.com/blog/how-does-an-lpu-work)
- [Como funciona uma NPU?](https://outcomeschool.com/blog/neural-processing-unit-npu)
- [Implantação de modelos na nuvem vs. no dispositivo](https://outcomeschool.com/blog/cloud-vs-on-device-model-deployment)
- [Como funciona o shadow deployment?](https://outcomeschool.com/blog/shadow-deployment)

### Etapa 13: Caso de uso real: agente de voz com IA em tempo real

Nesta etapa, vamos ver tudo se juntar numa das implantações mais pedidas pelos clientes: um agente de voz com IA em tempo real para atendimento, vendas ou agendamento. Ele envolve modelos, agentes, ferramentas, latência, streaming e design de sistemas ao mesmo tempo, o que faz dele o projeto completo ideal para um FDE.

- [Projetando um agente de voz com IA em tempo real](https://outcomeschool.com/blog/design-a-real-time-voice-ai-agent)
- [Cascata vs. speech-to-speech: como escolher a arquitetura certa de agente de voz?](https://outcomeschool.com/blog/cascaded-vs-speech-to-speech)
- [Qual a diferença entre agentes de voz half-duplex e full-duplex?](https://outcomeschool.com/blog/half-duplex-vs-full-duplex-voice-agents)
- [Qual a diferença entre WebRTC e WebSocket para agentes de voz com IA?](https://outcomeschool.com/blog/webrtc-vs-websocket-for-voice-ai)
- [O que é a alternância de turnos (turn-taking) num agente de voz com IA?](https://outcomeschool.com/blog/what-is-turn-taking-in-a-voice-ai-agent)
- [Como o endpointing decide quando o usuário terminou de falar?](https://outcomeschool.com/blog/endpointing-in-voice-agents)
- [Qual a diferença entre detecção de turno por silêncio e por modelo?](https://outcomeschool.com/blog/silence-vs-model-based-turn-detection)
- [Como o endpointing dinâmico se adapta à velocidade de fala do usuário?](https://outcomeschool.com/blog/dynamic-endpointing)
- [Por que um agente de voz interrompe as pessoas no meio da frase?](https://outcomeschool.com/blog/voice-agents-cutting-users-off)
- [Como um agente de voz lida com pausas longas quando o usuário está pensando?](https://outcomeschool.com/blog/long-pauses-in-voice-agents)
- [Como um agente de voz sabe que um número de telefone ou e-mail ainda não terminou?](https://outcomeschool.com/blog/unfinished-input-in-voice-agents)
- [O que é barge-in num agente de voz com IA?](https://outcomeschool.com/blog/what-is-barge-in-in-a-voice-ai-agent)
- [Como um agente de voz distingue uma interrupção real de uma tosse ou ruído de fundo?](https://outcomeschool.com/blog/interruption-vs-background-noise)
- [O que são backchannels e por que um "uhum" não deve parar o agente?](https://outcomeschool.com/blog/backchannels-in-voice-agents)
- [Como um agente de voz para de falar instantaneamente quando é interrompido?](https://outcomeschool.com/blog/stopping-speech-on-interruption)
- [Como um agente de voz trunca a memória só para o que o usuário de fato ouviu?](https://outcomeschool.com/blog/truncating-context-on-interruption)
- [Como um agente de voz se recupera de uma falsa interrupção?](https://outcomeschool.com/blog/false-interruption-recovery)
- [Como montar um orçamento de latência para um agente de voz com IA?](https://outcomeschool.com/blog/voice-agent-latency-budget)
- [Como se mede a latência voz a voz de um agente de voz?](https://outcomeschool.com/blog/voice-to-voice-latency)
- [Por que o tempo até o primeiro áudio importa mais que o tempo total de resposta?](https://outcomeschool.com/blog/time-to-first-audio)
- [Como a divisão em frases entrega a saída do LLM ao TTS mais rápido?](https://outcomeschool.com/blog/sentence-chunking-for-tts)
- [Como um modelo de TTS começa a falar antes de a frase inteira chegar?](https://outcomeschool.com/blog/streaming-tts)
- [Como a geração especulativa do LLM começa a responder antes de o usuário terminar?](https://outcomeschool.com/blog/speculative-generation-in-voice-agents)
- [Como frases de preenchimento escondem a latência num agente de voz?](https://outcomeschool.com/blog/filler-phrases-in-voice-agents)
- [Como um agente de voz esconde a demora de uma chamada de ferramenta lenta?](https://outcomeschool.com/blog/slow-tool-calls-in-voice-agents)
- [Como escrever um system prompt para um agente de voz, e não para um chatbot?](https://outcomeschool.com/blog/voice-agent-system-prompt)
- [Como funciona o function calling num agente de voz com IA?](https://outcomeschool.com/blog/function-calling-in-voice-agents)
- [Como um agente de voz lida com entradas estruturadas como datas, números e endereços?](https://outcomeschool.com/blog/structured-inputs-in-voice-agents)
- [Como um agente de voz confirma e corrige informações mal compreendidas?](https://outcomeschool.com/blog/confirm-and-correct-in-voice-agents)
- [Como um agente de voz gerencia o estado da conversa ao longo de uma ligação longa?](https://outcomeschool.com/blog/conversation-state-in-voice-agents)
- [Como funcionam as transferências entre agentes num sistema de voz com IA?](https://outcomeschool.com/blog/multi-agent-handoffs-in-voice-ai)
- [Como um agente de voz decide quando encerrar a ligação?](https://outcomeschool.com/blog/call-ending-in-voice-agents)
- [Como dicionários de pronúncia corrigem a forma como o TTS fala nomes e marcas?](https://outcomeschool.com/blog/pronunciation-dictionaries-for-tts)
- [Como o keyword boosting ajuda o ASR a reconhecer termos do domínio?](https://outcomeschool.com/blog/keyword-boosting-in-asr)
- [Como um agente de voz lida com sotaques e ambientes barulhentos?](https://outcomeschool.com/blog/accents-and-noise-in-voice-agents)
- [Como um agente de voz detecta e troca o idioma do usuário no meio da ligação?](https://outcomeschool.com/blog/language-switching-in-voice-agents)
- [Como um agente de voz com IA atende uma ligação telefônica?](https://outcomeschool.com/blog/phone-calls-in-voice-agents)
- [Como SIP e RTP levam uma ligação telefônica até um agente de voz?](https://outcomeschool.com/blog/sip-and-rtp)
- [Como funciona a entrada pelo teclado (DTMF) num agente de voz?](https://outcomeschool.com/blog/dtmf-in-voice-agents)
- [Como funciona a detecção de caixa postal e secretária eletrônica?](https://outcomeschool.com/blog/answering-machine-detection)
- [Como funciona um agente de voz para ligações ativas (outbound)?](https://outcomeschool.com/blog/outbound-calling-voice-agent)
- [Como um agente de voz transfere uma ligação para um humano junto com o contexto?](https://outcomeschool.com/blog/call-transfer-with-context)
- [Como avaliar um agente de voz com IA?](https://outcomeschool.com/blog/voice-agent-evaluation)
- [Como chamadores simulados testam um agente de voz automaticamente?](https://outcomeschool.com/blog/simulated-caller-testing)
- [Quais métricas importam para um agente de voz em produção?](https://outcomeschool.com/blog/voice-agent-metrics)
- [Como depurar uma ligação ruim de um agente de voz com traces e gravações?](https://outcomeschool.com/blog/debugging-voice-agent-calls)
- [Como os guardrails mantêm um agente de voz seguro em ligações ao vivo?](https://outcomeschool.com/blog/voice-agent-guardrails)
- [Como escalar um agente de voz com IA para milhares de ligações simultâneas?](https://outcomeschool.com/blog/scaling-voice-agents)
- [O que determina o custo por minuto de um agente de voz com IA?](https://outcomeschool.com/blog/voice-agent-cost-per-minute)

### Etapa 14: Preparação para entrevistas de Forward Deployed Engineer

Agora que aprendemos tudo, dos fundamentos de IA até a entrega de um sistema em produção no ambiente do cliente, é hora de se preparar para as entrevistas.

As entrevistas de FDE costumam testar três coisas:

- **Programação com agentes de IA:** desenvolvimento prático, do mundo real, usando agentes de código para construir, depurar e entregar uma funcionalidade de ponta a ponta.
- **Design de sistemas de IA:** projetar um sistema de RAG, um agente ou um agente de voz para um problema de cliente, considerando os trade-offs de qualidade, latência, custo e segurança. As etapas 5 a 13 e o guia [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) preparam você para isso.
- **Cenários com clientes:** recebemos um problema de negócio vago e precisamos fazer as perguntas certas, definir o que é sucesso, escolher uma abordagem e explicá-la de forma simples. As etapas 0 e 8 preparam você para isso.

Participe do programa [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) da Outcome School para aprender tudo isso.

### Licença

Esta tradução é uma obra derivada do original e é distribuída sob a mesma licença. O texto da licença é mantido em inglês, que é a sua versão oficial; veja também o arquivo [LICENSE](LICENSE).

```
   Copyright (C) 2026 Outcome School

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

Tradução para o português do Brasil: Douglas Lima. Modificações em relação ao original: tradução do texto, títulos dos artigos traduzidos (links mantidos para os originais em inglês) e inclusão desta nota de tradução.
