require('dotenv/config');

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
});

async function main() {
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  await prisma.product.createMany({
    data: [
      {
        nome: 'Teclado Mecânico',
        descricao: 'Teclado gamer RGB com switches azuis',
        preco: 150,
        imagem: '/images/teclado.jpg',
      },
      {
        nome: 'Mouse Gamer',
        descricao: 'Mouse com sensor de alta precisão',
        preco: 90,
        imagem: '/images/mouse.jpg',
      },
      {
        nome: 'Headset Pro',
        descricao: 'Headset com som imersivo e microfone',
        preco: 220,
        imagem: '/images/headset.jpg',
      },
    ],
  });

  console.log('Seed concluído.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });