/* Introdução à DOM */

/* Árvore DOM
window
| location
| document - html   | head - metadata
| history           | body - header/main/footer
*/

/* Métodos de acesso (Navegação DOM)
Marca: getElementsByTagName();
Id: getElementById();
Nome: getElementsByName();
Classe: getElementsByClassName();
Seletor: querySelector(); | querySelectorAll();
*/

/* Buscando por Tag/Marca
var p1 = window.document.getElementsByTagName('p')[0];
window.document.write(p1.innerText); // Traz sem a formatação
window.document.write(p1.innerHTML); // Traz com a formatação
alert(p1.innerHTML);
*/

/* Buscando por Id
var d = window.document.getElementById('msg'); //caso id ='msg'
d.style.background = 'blue';
d.innerText = 'Aguardando...';
*/

/* Buscando por Name
// Caso tenha algum atributo name
var docMsg = document.getElementsByName('msg')[0];
*/

/* Buscando por Classe
// Caso tenha alguma Classe
var docMsg = document.getElementsByClassName('msg')[0];
*/

/* Buscando com Seletor
// Método mais recente, para buscas rápidas
var teste = document.querySelector('div#msg'); // id
var teste = document.querySelector('div.msg'); // class
*/

/* Eventos DOM */

/* Eventos Mouse
// No caso do exemplo, usando div
mouseenter: mouse dentro da div
mousemove: movimento do mouse dentro da div
mousedown: clicar e segurar o botão do mouse
mouseup: soltar o botão do mouse
click: clique inteiro rapidamente
mouseout: quando sair da div

// Exemplo antes de addEventListener:
<div id="area" onclick="clicar()" onmouseenter="entrar()" onmouseout="sair()">
    Interaja...
</div>
// Depois de adicionar addEventListener:
<div id="area">
    Interaja...
</div>
<script>
    var area = document.getElementById('area');
    area.addEventListener('click', clicar);
    area.addEventListener('mouseenter', entrar);
    area.addEventListener('mouseout', sair);
</script>
*/

/* Exercícios - mouse
var area = document.getElementById('area');
area.addEventListener('click', clicar);
area.addEventListener('mouseenter', entrar);
area.addEventListener('mouseout', sair);
// Variável area poderia ter sido criada também dentro de cada função, e não de maneira global.

function clicar(){
    area.style.background = 'blue';
    area.innerText = "Clicou";
};
function entrar(){
    area.innerText = 'Entrou!';
}
function sair(){
    area.style.background = '#2d135c';
    area.innerText = 'Saiu!';
}
*/

/* Exercício - soma
// html
<input type="number" name="txtn1" id="txtn1">
+
<input type="number" name="txtn2" id="txtn2">
<input type="button" value="Somar" onclick="somar()">
<div id="res">Resultado</div>
// script
<script>
    function somar(){
        var tn1 = document.getElementById('txtn1');
        var tn2 = document.querySelector('input#txtn2');
        var n1 = Number(tn1.value);
        var n2 = Number(tn2.value);
        var res = window.document.getElementById('res');
        var soma = n1+n2;
        res.innerHTML = `Resultado da soma entre ${n1} e ${n2}: <strong>${soma}</strong>`;
    }
    
</script>
*/



