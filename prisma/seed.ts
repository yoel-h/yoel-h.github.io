import { PrismaClient, Role } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const patient = await prisma.user.upsert({ where:{email:"patient@example.com"}, update:{}, create:{email:"patient@example.com",name:"Pat Patient",role:Role.PATIENT,passwordHash:"demo"} });
  const provider = await prisma.user.upsert({ where:{email:"provider@example.com"}, update:{}, create:{email:"provider@example.com",name:"Pri Provider",role:Role.PROVIDER,passwordHash:"demo"} });
  const p = await prisma.patientProfile.upsert({ where:{userId:patient.id}, update:{}, create:{userId:patient.id,timezone:"America/New_York"} });
  await prisma.consentRecord.create({ data:{patientId:p.id,grantedToUserId:provider.id,active:true} });
}
main().finally(()=>prisma.$disconnect());
