// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const userCount = await prisma.user.count();

    if (userCount > 0) {
        console.log('Database has been seeded, skipping...');
        return;
    }
    await prisma.user.createMany({
        data: [
        {
            login: 'john_doe',
            fullName: 'John Doe',
            gender: 'male',
            age: 30,
            phone: '+1234567890',
            email: 'john@example.com',
            avatar: 'https://example.com/avatar1.jpg',
            registrationDate: new Date('2023-01-15'),
            isActive: true,
        },
        {
            login: 'jane_smith',
            fullName: 'Jane Smith',
            gender: 'female',
            age: 25,
            phone: '+1987654321',
            email: 'jane@example.com',
            avatar: 'https://example.com/avatar2.jpg',
            registrationDate: new Date('2023-03-20'),
            isActive: true,
        },
        ],
    });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });