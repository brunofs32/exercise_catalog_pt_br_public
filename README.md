# Catálogo público de exercícios PT-BR

Arquivos estáticos usados pelo aplicativo Fortyn para exibir um catálogo de
exercícios sem incluir todas as mídias no APK/IPA.

## Conteúdo

- `data/exercises.json`: catálogo consolidado.
- `data/exercises/<id>.json`: detalhe por identificador.
- `media/thumbnails/<filename>.jpg`: miniaturas para listas.
- `media/gifs/<filename>.gif`: animações originais para a tela de detalhes.
- `scripts/enrich_catalog_tags.mjs`: curadoria reproduzível das tags de busca.

Os identificadores e nomes físicos dos arquivos devem permanecer estáveis. O
campo `media.sha256` do catálogo identifica o conteúdo de cada GIF e deve ser
usado para validação e invalidação de cache.

## Tags de busca

- `sem_equipamento`: exige apenas o peso corporal.
- `casa`: usa peso corporal ou equipamento portátil comum.
- `idosos` e `obesos`: seleção conservadora de movimentos iniciantes,
  estáveis e de baixo impacto potencialmente adaptáveis. Essas tags facilitam
  a busca e não afirmam adequação individual nem substituem avaliação de um
  profissional habilitado.

## Revisão de conteúdo

Registros com `reviewStatus: manual_review` ainda exigem validação individual
por profissional habilitado. O conteúdo não deve ser apresentado como
orientação profissional certificada.

## Avisos

Consulte [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) antes de reutilizar ou
redistribuir as mídias. A comprovação dos direitos de uso e distribuição das
mídias permanece responsabilidade do proprietário deste repositório.
