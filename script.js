const menuButton=document.getElementById('menuToggle');const nav=document.getElementById('nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('active');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('active');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
const details={
marketing:['Marketing et communication','Conseil marketing, communication digitale, publicité, promotion commerciale et visibilité des entreprises.'],
commerce:['Commerce général et import-export','Activités de commerce, approvisionnement et échanges de marchandises, dans le respect des autorisations applicables.'],
prestations:['Prestations de services','Prestations et accompagnement adaptés aux besoins exprimés par les entreprises, organisations et particuliers.'],
informatique:['Matériel informatique','Commercialisation d’ordinateurs, d’accessoires et d’équipements informatiques.'],
transport:['Transport et livraison','Organisation de solutions de transport et de livraison adaptées aux besoins des clients.'],
representation:['Représentation commerciale','Représentation, mise en relation et accompagnement dans les relations commerciales.']
};
const modal=document.getElementById('modal');
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{const d=details[btn.dataset.service];document.getElementById('modalTitle').textContent=d[0];document.getElementById('modalText').textContent=d[1];modal.classList.add('open');modal.setAttribute('aria-hidden','false');}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
document.getElementById('close').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});document.getElementById('modalLink').addEventListener('click',closeModal);
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('name').value.trim(),email=document.getElementById('email').value.trim(),service=document.getElementById('service').value,message=document.getElementById('message').value.trim();if(!name||!email||!service||!message)return;const body=`Bonjour SAG VISION MARKETING COMPAGNY,\n\nNom : ${name}\nE-mail : ${email}\nService : ${service}\n\nMessage :\n${message}`;document.getElementById('status').textContent='Ouverture de WhatsApp pour confirmer l’envoi…';window.open('https://wa.me/23594913176?text='+encodeURIComponent(body),'_blank','noopener,noreferrer');});
document.getElementById('year').textContent=new Date().getFullYear();