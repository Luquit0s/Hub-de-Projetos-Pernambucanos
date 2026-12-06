// Uso (na pasta front-end):  node corrigir3.js
const fs = require('fs'), f = 'public/js/login.js';
if (!fs.existsSync(f)) { console.log('✗ não encontrado: ' + f); process.exit(1); }
let s = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
if (s.includes('Erro no servidor')) { console.log('• login.js (já estava corrigido)'); process.exit(0); }
const passos = [
  ["setAviso('Usuário ou senha incorretos.');",
   "setAviso(res.status === 401 ? 'Usuário/e-mail ou senha incorretos.' : 'Erro no servidor (código ' + res.status + ').');"],
  ["'Usuário'", "'Usuário ou e-mail'"],
  ["'seu usuário'", "'seu usuário ou e-mail'"],
  ["'Lembrar meu usuário'", "'Lembrar meu acesso'"],
];
let falhou = 0;
for (const [de, para] of passos) {
  if (s.includes(de)) s = s.replace(de, () => para); else { falhou++; console.log('✗ trecho não encontrado: ' + de); }
}
fs.writeFileSync(f, s);
console.log(falhou ? '\n' + falhou + ' aviso(s).' : '✓ login.js atualizado');
