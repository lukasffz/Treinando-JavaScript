/* Formas de delimitar String em JS
let s1 = "JavaScript";
let s2 = 'JavaScript';
let s3 = `JavaScript`;
*/
/* Tipos Primitivos:
- String: texto, delimitado por aspas simples, duplas ou crases.
- Number: números, inteiros ou decimais.
| - Infinity: resultado de divisão por zero ou número muito grande.
| - NaN: resultado de operação matemática inválida.
| - BigInt: números inteiros muito grandes, representados por um número seguido de n (ex: 123n).
- Boolean: true ou false.
- Null: ausência de valor, representado por null.
- Undefined: variável declarada mas não inicializada, representada por undefined.
- object: coleção de propriedades, representado por chaves {}.
- function: bloco de código reutilizável, representado por function() {} ou () => {}.
- Symbol: valor único e imutável, usado para identificar propriedades de objetos.
*/
/* Variáveis: let, const e var
// let: variável de escopo de bloco, pode ser reatribuída.
// const: variável de escopo de bloco, não pode ser reatribuída.
// var: variável de escopo global ou de função, pode ser reatribuída, mas não é recomendado usar var.
*/
/* Identificadores (nome de variáveis)
Começam com letra, $ ou _ e podem conter letras, números, $ ou _.
Não podem ser palavras reservadas.
Não podem conter espaços.
Não podem começar com número.
Pode usar acentos e símbolos, mas não é recomendado.
*/
// typeof <var>: operador que retorna o tipo de dado de uma variável ou expressão.
// prompt: Retorna uma string com a entrada do usuário, ou null se o usuário cancelar.
// Use document.write() para escrever diretamente no documento HTML, mas é recomendado usar console.log() para depuração e alert() para mensagens ao usuário.
// Ou document.writeln() para escrever com quebra de linha, mas não é recomendado usar document.write() em geral, pois pode sobrescrever o conteúdo da página se usado após o carregamento.

/* Interação com o usuário (1)*/
/* Ex.001: Primeiras interações
alert("Oi, bom dia!");
confirm("Você está gostando do curso?");
let nome = prompt("Qual é o seu nome?");
alert("Olá, " + nome + "! Seja bem-vindo ao curso de JavaScript.");
*/

/* TRATAMENTO DE DADOS */
/* Tratando 'number' (2) */
/* Ex.002.1: Tratando dentro do próprio prompt que a variável recebe
let num1 = Number.parseInt(prompt('Digite um número'));
let num2 = Number.parseInt(prompt('Digite outro número'));
let resultado = num1 + num2;
alert('O resultado da soma é: ' + resultado);
*/
/* Ex.002.2: Tratando diretamente no resultado
var numero1 = prompt('Digite um número'); // Recebe a entrada do usuário como string
var numero2 = prompt('Digite outro número'); // Recebe a entrada do usuário como string
var resultado = Number(numero1) + Number(numero2); // Converte as strings para números e faz a soma
alert('O resultado da soma é: ' + resultado);
*/
/* Ex.Extra: Tratando variável apenas com Number, sem precisar usar parseInt ou parseFloat
var numero1 = Number(prompt('Digite um número')); // Recebe a entrada do usuário como string
var numero2 = Number(prompt('Digite outro número')); // Recebe a entrada do usuário como string
var resultado = numero1+numero2;
alert('O resultado da soma é: ' + resultado);
*/
/* Explicação Extra 
Pode-se usar também Number.parseFloat() para números decimais, ou simplesmente Number() que funciona para ambos os casos.
Além disso, o operador + pode ser usado para concatenar strings, mas se um dos operandos for um número, ele tentará converter o outro operando para número. Por isso é importante tratar os dados corretamente para evitar resultados inesperados.
Extra: Pode-se usar também diretamente a função parseInt() ou parseFloat() sem o prefixo Number, pois elas são globais, mas é recomendado usar Number.parseInt() ou Number.parseFloat() para evitar confusão com outras funções que possam ter o mesmo nome.
*/

/* Tratando 'string' (3) */
/* Ex.003.1: Concatenando strings
let nome = prompt('Qual é o seu nome?');
let sobrenome = prompt('Qual é o seu sobrenome?');
let nomeCompleto = nome + " " + sobrenome;
alert('Olá, ' + nomeCompleto + '! Seja bem-vindo.');
*/
/* Ex.003.2: Convertendo Números para Strings
let n1 = 10;
alert("O número é: " + String(n1)); // Ou usar n.toString()
*/

/* Formatação de Strings (4) */
/* Ex.004.1: Utilizando template literals (crases)
let nome = prompt('Qual é o seu nome?');
let sobrenome = prompt('Qual é o seu sobrenome?');
alert(`Olá, ${nome} ${sobrenome}! Seja bem-vindo.`);
*/
/* Ex.004.2: Utilizando concatenação com strings
let nome = prompt('Qual é o seu nome?');
let sobrenome = prompt('Qual é o seu sobrenome?');
alert('Olá, ' + nome + ' ' + sobrenome + '! Seja bem-vindo.');
*/
/* Ex.004.3: Utilizando métodos de strings
let nome = prompt('Qual é o seu nome?');
document.write(`Olá, ${nome}! Seu nome tem ${nome.length} letras!`);
document.write('Seu nome em maiúsculas é: ' + nome.toUpperCase());
document.write('Seu nome em minúsculas é: ' + nome.toLowerCase());
*/
/* Explicação Extra
Template literals permitem a inclusão de expressões dentro de strings usando a sintaxe ${expressão} (Também chamada de placeholder), o que torna o código mais legível e fácil de escrever, especialmente quando se tem várias variáveis ou expressões para incluir na string. Além disso, as template literals preservam quebras de linha e espaços, o que pode ser útil para formatar mensagens mais complexas.
*/
/* Atributos mais usados para strings: 
<var>.length: Retorna o número de caracteres em uma string.
<var>.concat(string1, string2, ...): Retorna uma nova string concatenando as strings fornecidas.
<var>.capitalize(): Retorna a string com a primeira letra em maiúscula e o restante em minúscula.
<var>.toUpperCase(): Retorna a string em letras maiúsculas.
<var>.toLowerCase(): Retorna a string em letras minúsculas.
<var>.toString(): Retorna a string representando o objeto. Para strings, retorna a própria string.
<var>.trim(): Remove espaços em branco do início e do fim da string.
<var>.indexOf(substring): Retorna o índice da primeira ocorrência da substring, ou -1 se não encontrada.
<var>.lastIndexOf(substring): Retorna o índice da última ocorrência da substring, ou -1 se não encontrada.
<var>.slice(início, fim): Retorna uma parte da string entre os índices início e fim (fim não incluído).
<var>.substring(início, fim): Retorna uma parte da string entre os índices início e fim (fim não incluído), mas não aceita índices negativos.
<var>.substr(início, comprimento): Retorna uma parte da string a partir do índice início com o comprimento especificado.
<var>.replace(substring, novaSubstring): Retorna uma nova string com a primeira ocorrência da substring substituída por novaSubstring.
<var>.replaceAll(substring, novaSubstring): Retorna uma nova string com todas as ocorrências da substring substituídas por novaSubstring.
<var>.split(separador): Retorna um array de substrings divididas pelo separador.
<var>.includes(substring): Retorna true se a substring for encontrada na string, ou false caso contrário.
<var>.startsWith(substring): Retorna true se a string começar com a substring, ou false caso contrário.
<var>.endsWith(substring): Retorna true se a string terminar com a substring, ou false caso contrário.
<var>.charAt(índice): Retorna o caractere na posição do índice especificado.
<var>.charCodeAt(índice): Retorna o código Unicode do caractere na posição do índice especificado.
<var>.repeat(n): Retorna uma nova string repetida n vezes.
<var>.padStart(tamanho, stringDePreenchimento): Retorna uma nova string preenchida no início até atingir o tamanho especificado.
<var>.padEnd(tamanho, stringDePreenchimento): Retorna uma nova string preenchida no final até atingir o tamanho especificado.
<var>.match(expressãoRegular): Retorna um array com as correspondências da expressão regular na string, ou null se não houver correspondências.
*/

/* Formatação de Números (5) */
/* Ex.005.1: Utilizando toFixed() para formatar números decimais
let num = 3.14159;
alert('Número formatado: ' + num.toFixed(2)); // Exibe "Número formatado: 3.14"
// Extra - ponto por vírgula
alert(`Número formatado substituindo ponto por vírgula: ${num.toFixed(2).replace('.', ',')}`); // Exibe "Número formatado: 3,14" (substitui ponto por vírgula)
*/
/* Ex.005.2: Utilizando toLocaleString() para formatar números de acordo com a localidade
let num = 1234567.89;
alert('Número formatado (pt-BR): ' + num.toLocaleString('pt-BR')); // Exibe "Número formatado (pt-BR): 1.234.567,89"
alert('Número formatado (en-US): ' + num.toLocaleString('en-US')); // Exibe "Número formatado (en-US): 1,234,567.89"
// Extra - formatando moeda
alert('Número formatado como moeda (pt-BR): ' + num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })); // Exibe "Número formatado como moeda (pt-BR): R$ 1.234.567,89"
alert('Número formatado como moeda (en-US): ' + num.toLocaleString('en-US', { style: 'currency', currency: 'USD' })); // Exibe "Número formatado como moeda (en-US): $1,234,567.89"
*/
/* Explicação Extra
O método toFixed() é útil para limitar o número de casas decimais exibidas, enquanto o método toLocaleString() é mais poderoso para formatar números de acordo com as convenções de diferentes localidades, incluindo a formatação de moeda. É importante escolher o método adequado dependendo do contexto em que o número será exibido.
*/

/* Tipos de Operadores (6) */
/* Aritméticos: + | - | * | / | % | **
Ordem de Precedência dos operadores Aritméticos: () -> ** -> * | / | % -> + | -
*/
/* Ex.006.1: Operações aritméticas Simples
var a = 5+3;
var b = a%5;
var c = 5*b**2;
var d = 10-a/2;
var e = 6*2/d;
var f = b%e+4/e;
*/
/* - */
/* Atribuição: += | -= | *= | /= | %= | **= */
/* Ex.006.2: Auto-atribuições
let n = 3; //3
n = n + 4; //7
n = n - 5; //2
n = n * 4; //8
n = n / 2; //4
n = n ** 2; //16
n = n % 5; //1
// Simplificando
let n = 3; //3
n+=4; //7
n-=5; //2
n*=4; //8
n/=2; //4
n**=2; //16
n%=5; //1
*/
/* Ex.:006.3: Incremento
var x = 5;
x = x + 1;
x = x - 1;
// Simplificando
x++;
x--;
*/
/* - */
/* Relacionais: > | < | >= | <= | == | != | === */
/* Extra Sobre Igualdade/Diferença
Igualdade Estrita: === | Retorna `true` apenas se valor e tipo forem idênticos
Igualdade Solta/Ampla: == | Retorna `true` comparando apenas o valor
Diferença Estrita: !== | Retorna `true` comparando valor OU tipo
// Extra - Comparando Objetos e Arrays
Para objetos ({}) e arrays ([]), a comparação direta === verifica se eles ocupam o mesmo local na memória (referência), e não se o conteúdo é igual. 
[] === [] (false)
Para comparar o conteúdo, você deve criar uma função de verificação profunda (deep comparison) ou usar bibliotecas como Lodash (_.isEqual). 

Resumo dos tipos de dados falsy
Se precisar verificar se uma variável é "falsa", o JavaScript considera false, 0, "" (string vazia), null, undefined e NaN como false quando usados em comparações lógicas. 
*/
/* - */
/* Lógicos: ! - && - || */
/* - */
/* Ternário: ? : */
/* Sintaxe: <teste>?<true>:<false>
// Exemplo:
var nota1 = Number(prompt('Informe Nota 1: '));
var nota2 = Number(prompt('Informe Nota 2: '));
var nota3 = Number(prompt('Informe Nota 3: '));
var media = (nota1+nota2+nota3)/3;
var statusMedia = media>=7?'Aprovado':'Reprovado';
alert(`A Média do aluno foi: ${media}\n ${statusMedia}!`);

*/
/* - */

