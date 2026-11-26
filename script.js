/* PERSONALIZAÇÃO: altere os textos, contatos e produtos abaixo. */
const CONFIG = {
  marca: 'Casa Prática',
  titulo: 'Mais praticidade para a sua casa.',
  apresentacao: 'Ideias para organizar, preparar e aproveitar melhor cada cantinho.',
  sobre: 'A Casa Prática reúne ideias simples para facilitar a rotina. Esta é uma demonstração, não uma loja ativa.',
  email: '', // Exemplo de formato: nome@dominio.com. Preencha com um endereço real.
  whatsapp: '', // Número real com país e DDD, apenas dígitos. Ex.: 55 + DDD + número.
  instagram: '', // URL real completa começando com https://
  produtos: [
    {nome:'Organizador ajustável para gavetas', categoria:'Organização', preco:79, icone:'🗂️', imagem:'', descricao:'Uma ideia para separar itens e aproveitar melhor as gavetas.'},
    {nome:'Dispenser para detergente com porta-esponja', categoria:'Cozinha', preco:67, icone:'🧽', imagem:'', descricao:'Uma ideia para organizar os itens de lavar louça.'},
    {nome:'Organizador de tampas e panelas', categoria:'Cozinha', preco:97, icone:'🍳', imagem:'', descricao:'Uma opção para guardar utensílios com mais ordem.'},
    {nome:'Kit de utensílios de silicone', categoria:'Cozinha', preco:87, icone:'🍴', imagem:'', descricao:'Utensílios para apoiar o preparo das receitas.'},
    {nome:'Cesto organizador multiuso', categoria:'Organização', preco:117, icone:'🧺', imagem:'', descricao:'Uma ideia para reunir objetos em diferentes ambientes.'},
    {nome:'Kit de escovas para limpeza', categoria:'Limpeza', preco:147, icone:'🧹', imagem:'', descricao:'Escovas para ajudar na rotina de limpeza.'}
  ]
};

const $ = id => document.getElementById(id);
const money = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const normalize = s => s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const node = (tag, text, cls) => { const e=document.createElement(tag); if(text!==undefined)e.textContent=text; if(cls)e.className=cls; return e; };
let cart=[];
document.querySelectorAll('[data-brand]').forEach(e=>e.textContent=CONFIG.marca);
$('hero-title').textContent=CONFIG.titulo; $('hero-text').textContent=CONFIG.apresentacao; $('about').textContent=CONFIG.sobre;
[...new Set(CONFIG.produtos.map(p=>p.categoria))].sort().forEach(c=>{const o=node('option',c);o.value=c;$('category').append(o)});
function render(){
  const q=normalize($('search').value.trim()), cat=$('category').value;
  const matches=CONFIG.produtos.map((p,i)=>({p,i})).filter(({p})=>(!cat||p.categoria===cat)&&normalize(p.nome+' '+p.categoria+' '+p.descricao).includes(q));
  $('products').replaceChildren(); $('result').textContent=matches.length ? `${matches.length} produto(s) de exemplo` : 'Nenhum produto encontrado. Experimente outra busca.';
  for(const {p,i} of matches){
    const card=node('article',undefined,'product'), art=node('div',undefined,'art'), body=node('div',undefined,'content');
    if(p.imagem && /^assets\/[a-zA-Z0-9._/-]+$/.test(p.imagem) && !p.imagem.includes('..')){const img=node('img');img.src=p.imagem;img.alt='Imagem ilustrativa: '+p.nome;img.loading='lazy';art.append(img)} else {art.textContent=p.icone;art.setAttribute('aria-hidden','true')}
    const add=node('button','Adicionar à sacola');add.type='button';add.setAttribute('aria-label','Adicionar '+p.nome+' à sacola de demonstração');
    add.addEventListener('click',()=>{cart.push(i);updateCart();$('cart').showModal()});
    body.append(node('span',p.categoria+' · EXEMPLO','small'),node('h3',p.nome),node('p',p.descricao),node('p',money(p.preco),'price'),node('p','Preço ilustrativo','small'),add);
    card.append(art,body);$('products').append(card);
  }
}
function updateCart(){
  $('count').textContent=cart.length; $('cart-items').replaceChildren();
  if(!cart.length) $('cart-items').append(node('p','Sua sacola está vazia.'));
  [...new Set(cart)].forEach(i=>{const p=CONFIG.produtos[i], qty=cart.filter(x=>x===i).length, row=node('div',undefined,'cart-row');
    const text=node('span',`${p.nome} · ${qty} × ${money(p.preco)}`), remove=node('button','Remover 1');remove.type='button';remove.setAttribute('aria-label','Remover uma unidade de '+p.nome);
    remove.addEventListener('click',()=>{cart.splice(cart.indexOf(i),1);updateCart()});row.append(text,remove);$('cart-items').append(row)});
  $('total').textContent=money(cart.reduce((sum,i)=>sum+CONFIG.produtos[i].preco,0));
}
$('search').addEventListener('input',render);$('category').addEventListener('change',render);
$('open-cart').addEventListener('click',()=>{updateCart();$('cart').showModal()});
$('close-cart').addEventListener('click',()=>$('cart').close());$('continue').addEventListener('click',()=>$('cart').close());
function contact(label,href){const a=node('a',label);a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}$('contacts').append(a)}
if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email))contact('Enviar e-mail','mailto:'+CONFIG.email);
if(/^\d{10,15}$/.test(CONFIG.whatsapp))contact('Conversar no WhatsApp','https://wa.me/'+CONFIG.whatsapp);
try{const u=new URL(CONFIG.instagram);if(u.protocol==='https:' && u.hostname==='www.instagram.com')contact('Instagram',u.href)}catch{}
if($('contacts').children.length)$('contact-note').textContent='Escolha como entrar em contato:';
render();updateCart();
