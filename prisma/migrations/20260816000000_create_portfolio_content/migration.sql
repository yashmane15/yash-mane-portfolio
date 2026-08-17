CREATE TABLE "PortfolioContent" (
  "id" TEXT NOT NULL,
  "draftContent" JSONB NOT NULL,
  "publishedContent" JSONB NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "publishedAt" TIMESTAMP(3),
  CONSTRAINT "PortfolioContent_pkey" PRIMARY KEY ("id")
);
