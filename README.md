# FilipeCams (exe único)

Executável com o HTML fornecido pelo utilizador (versão com **CÂMARA / FOTOS / ☁ NUVEM**).

## Executar

`APPS\FilipeCams\FilipeCams.exe`

Não precisa de Node nem de instalação; a pasta `FilipeCams-win32-x64` tem de ficar junto do `.exe`.

## Como funciona

- O Electron serve o `index.html` num mini-servidor interno em `http://127.0.0.1:31779/` (apenas ficheiros estáticos, sem base de dados nem dependências).
- Usar `localhost` em vez de `file://` é necessário para a câmara e para que a origem OAuth (`http://127.0.0.1:31779`) seja aceite pelo Google/Microsoft na aba ☁ NUVEM.
- `peerjs.min.js` e `msal-browser.min.js` estão incluídos localmente. O script do Google GIS continua a ser carregado de `accounts.google.com` (precisa de internet).
- Contas/fotos ficam em `localStorage`/IndexedDB do perfil do Electron, separadas da PWA do Chrome.
- Conta inicial criada automaticamente: `admin` / `admin` (painel de administração).
- Porta alternativa: variável de ambiente `FC_PORT`.

## Notas para a nuvem

Nas consolas Google/Microsoft, registar `http://127.0.0.1:31779` como origem JavaScript autorizada e `http://127.0.0.1:31779/` como URI de redirecionamento SPA. Depois colar os Client IDs em **☁ NUVEM → Ligações** e guardar.
