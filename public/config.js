// ==========================================
// CONFIGURACIÓN DE PAGOS Y ENLACES
// ==========================================
const config = {
    pagos: {
        paypalUser: "Tobiascaminos", // Tu usuario para crear el link automático (sin el @gmail.com)
        mpAlias: "jose.caminos.mp",
        naranjaAlias: "CAMINOS.JOSE"
    },
    enlaces: {
        discord: "https://discord.gg/tx2zQ4hpAn"
    }
};

// ==========================================
// PLANES DE MINECRAFT
// ==========================================
const mcPlans = [
    { name: "COAL", ram: "2 GB", priceText: "$2.60", priceNum: 2.60, db: 6, ports: 2, backups: 2, cores: 1, storage: 40 },
    { name: "LAPISLÁZULI", ram: "4 GB", priceText: "$5.20", priceNum: 5.20, db: 6, ports: 2, backups: 4, cores: 2, storage: 80 },
    { name: "REDSTONE", ram: "6 GB", priceText: "$7.80", priceNum: 7.80, db: 8, ports: 2, backups: 4, cores: 3, storage: 120 },
    { name: "IRON", ram: "8 GB", priceText: "$10.40", priceNum: 10.40, db: 10, ports: 2, backups: 6, cores: 4, storage: 160 },
    { name: "GOLD", ram: "10 GB", priceText: "$13.00", priceNum: 13.00, db: 10, ports: 2, backups: 6, cores: 5, storage: 200 },
    { name: "DIAMOND", ram: "12 GB", priceText: "$15.60", priceNum: 15.60, db: 8, ports: 2, backups: 8, cores: 6, storage: 240, sub: true },
    { name: "EMERALD", ram: "14 GB", priceText: "$18.20", priceNum: 18.20, db: 10, ports: 2, backups: 8, cores: 6, storage: 280, sub: true },
    { name: "NETHERITE", ram: "16 GB", priceText: "$20.80", priceNum: 20.80, db: 12, ports: 2, backups: 8, cores: 6, storage: 320, sub: true }
];