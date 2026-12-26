# Como adicionar o próximo caso ao portfólio

Cada projeto do site é um caso com três respostas: **qual era o problema, o que eu fiz e o que saiu disso.** Os cards ficam em `src/components/Projects.tsx`, na lista `projects`.

## 1. Escreva as três respostas antes de mexer no código

- **Problema:** o que me incomodava ou o que eu queria conseguir fazer, em uma ou duas frases.
- **O que eu fiz:** o que o programa faz e com quais ferramentas. Separe o que a IA fez do que eu decidi.
- **O que saiu disso:** um resultado que eu consiga mostrar (um número, uma tela, um teste que passa) e uma limitação real. Se não consigo provar, não escrevo.

## 2. Adicione o card

O site existe em português e em inglês. Por isso, cada texto tem duas versões, `pt` e `en`, lado a lado. Copie um card existente em `Projects.tsx` e troque os campos:

```ts
{
  title: "Nome do projeto",
  description: {
    pt: "Problema e o que o programa faz, em 2 ou 3 frases.",
    en: "The problem and what the program does, in 2 or 3 sentences.",
  },
  tags: ["Java", { pt: "testes offline", en: "offline tests" }],
  link: "https://github.com/viniresemrosa/NomeDoRepositorio",
  terminal: ["linha 1 que o programa realmente mostra", "linha 2"],
  ai: { pt: "O que a IA fez neste projeto.", en: "What the AI did in this project." },
  decision: { pt: "O que eu decidi ou escrevi sozinho.", en: "What I decided or wrote on my own." },
  result: { pt: "O que saiu disso e o que ainda vou melhorar.", en: "What came of it and what I will improve." },
}
```

O campo `terminal` é opcional e deve usar só texto que o programa realmente imprime. O campo `result` também é opcional. Em `tags`, use texto simples quando a palavra é igual nas duas línguas.

Para abrir o site direto em uma língua, use `?lang=pt` ou `?lang=en` no fim do endereço.

## 3. Confira antes de enviar

1. Rode `npx vite build` e veja se termina sem erro.
2. Abra o site no computador e no celular (sem rolagem lateral) e leia o card inteiro, nas duas línguas (botão PT / EN no topo).
3. Confira que o repositório do `link` está público e tem um README que explica o projeto.

## 4. Envie

```bash
git add src/components/Projects.tsx
git commit -m "Adiciona o caso NomeDoProjeto"
git push origin main
```

O GitHub Actions publica o site sozinho em cerca de 1 minuto. Veja o resultado na aba Actions do repositório e depois abra https://viniresemrosa.github.io/.
