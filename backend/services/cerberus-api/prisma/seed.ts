import { PrismaClient } from '@prisma/client';
import { regions, genders, users, roles, tokens } from './seedData/';

const prisma = new PrismaClient();

async function main() {
  // for (const region of regions) {
  //   const foundReg = await prisma.region.findFirst({
  //     where: { id: region.id },
  //   });
  //   if (foundReg) {
  //     await prisma.region.update({
  //       where: { id: foundReg.id },
  //       data: region,
  //     });
  //   } else {
  //     await prisma.region.create({ data: region });
  //   }
  // }
  // for (const gender of genders) {
  //   const foundGen = await prisma.gender.findFirst({
  //     where: { id: gender.id },
  //   });
  //   if (foundGen) {
  //     await prisma.gender.update({
  //       where: { id: foundGen.id },
  //       data: gender,
  //     });
  //   } else {
  //     await prisma.gender.create({ data: gender });
  //   }
  // }
  // for (const role of roles) {
  //   const foundRole = await prisma.role.findFirst({
  //     where: { id: role.id },
  //   });
  //   if (foundRole) {
  //     await prisma.role.update({ where: { id: foundRole.id }, data: role });
  //   } else {
  //     await prisma.role.create({ data: role });
  //   }
  // }
  // for (const user of users) {
  //   const foundUser = await prisma.users.findFirst({
  //     where: { email: user.email },
  //   });
  //   if (foundUser) {
  //     await prisma.users.update({ where: { id: foundUser.id }, data: user });
  //   } else {
  //     await prisma.users.create({ data: user });
  //   }
  // }
  // for (const token of tokens) {
  //   const foundToken = await prisma.verifyTokens.findFirst({
  //     where: { uid: token.uid },
  //   });
  //   if (foundToken) {
  //     await prisma.verifyTokens.update({
  //       where: { id: foundToken.id },
  //       data: token,
  //     });
  //   } else {
  //     await prisma.verifyTokens.create({ data: token });
  //   }
  // }
}

main()
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
