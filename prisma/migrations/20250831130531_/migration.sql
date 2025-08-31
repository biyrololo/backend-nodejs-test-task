-- CreateTable
CREATE TABLE "public"."users" (
    "id" SERIAL NOT NULL,
    "login" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "gender" TEXT,
    "age" INTEGER,
    "phone" TEXT,
    "email" TEXT,
    "avatar" TEXT,
    "registrationDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_login_key" ON "public"."users"("login");
