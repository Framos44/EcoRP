# ♻️ EcoRP

> Seu lixo eletrônico com destino certo a um clique.

Aplicativo mobile para **agendar a coleta de lixo eletrônico** e **mapear ecopontos** (locais de descarte correto), feito com React Native e Expo.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=for-the-badge&logo=openstreetmap&logoColor=white)

---

## ✨ Funcionalidades

- **Cadastro e login** de usuários (nome, endereço, telefone, e-mail e senha) por meio de uma API própria.
- **Agendamento de coleta:** tipo de item, descrição, endereço de coleta, instruções para o motorista e período de preferência.
- **Cadastro de ecopontos:** categoria (Eletrônicos, Recicláveis ou Entulho), foto e endereço, que pode ser digitado ou detectado pelo **GPS**.
- **Mapa:** o endereço vira coordenadas com o **Nominatim (OpenStreetMap)**, e cada ecoponto aparece no mapa, com botão para abrir a rota no Google Maps.
- **Em breve:** telas de **recompensas** (pontos por reportar ecopontos) e **pagamento**.

## 🏗️ Arquitetura

```text
 ┌──────────────────────────┐    HTTP / JSON    ┌──────────────────────┐
 │   App (React Native)     │ ────────────────▶ │  API Node.js (PM2)   │
 │   Expo Router            │                   └──────────┬───────────┘
 │   AsyncStorage (local)   │                              │
 └────────────┬─────────────┘                              ▼
              │                                   ┌──────────────────┐
              ▼                                   │   PostgreSQL     │
     Nominatim (OpenStreetMap)                    └──────────────────┘
     geocodificação de endereços
```

## 🧰 Stack

| Camada | Tecnologias |
|---|---|
| App | React Native 0.81, Expo 54, Expo Router, TypeScript/JavaScript |
| Recursos nativos | expo-location (GPS), expo-image-picker (fotos), react-native-maps |
| Dados locais | AsyncStorage |
| Backend | Node.js, PostgreSQL, PM2 |
| Mapas | Nominatim / OpenStreetMap |

## 🗂️ Estrutura

```text
├── app/
│   ├── index.tsx            # Login e cadastro
│   ├── agendamento.tsx      # Agendamento de coleta
│   ├── (tabs)/              # Lista de ecopontos
│   └── ecopontos/           # Home, cadastro, detalhes e mapa de ecopontos
├── src/
│   ├── components/          # BottomNav, EcopontoCard, MapaEcoponto
│   ├── services/geocode.js  # Endereço → coordenadas (Nominatim)
│   └── storage/ecopontos.js # Persistência local dos ecopontos
├── banco.js                 # Cliente da API (cadastro, login, exclusão)
└── assets/                  # Ícones e splash
```

## 🚀 Como rodar

Pré-requisitos: [Node.js](https://nodejs.org/) LTS e o app **Expo Go** no celular.

```bash
npm install
npx expo start -c
```

Depois, escaneie o QR Code com o Expo Go. Para rodar fora da rede local, use `npx expo start --tunnel`.

> **API:** o endereço do servidor fica na constante `API` em `banco.js`. Aponte para o IP onde a API Node.js está rodando, por exemplo `http://192.168.0.10:3000`.

## 📌 Status

- [x] Login e cadastro integrados à API
- [x] Agendamento de coleta
- [x] Cadastro de ecopontos com foto, GPS e mapa
- [ ] Recompensas
- [ ] Pagamento
- [ ] Publicar o código da API neste repositório

---

Feito por **Felipe Ramos**: [GitHub](https://github.com/Framos44) · [LinkedIn](https://www.linkedin.com/in/felipe-domingos-ramos-2745692a8)
