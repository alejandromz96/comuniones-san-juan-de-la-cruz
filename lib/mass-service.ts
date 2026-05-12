import { prisma } from "@/lib/prisma";
import type {
  CreateChildValues,
  CreateMassValues,
  UpdateChildValues,
  UpdateMassValues,
} from "@/validation/masses";

export async function getMasses() {
  return prisma.communionMass.findMany({
    include: {
      _count: {
        select: {
          children: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getMassById(id: string) {
  return prisma.communionMass.findUnique({
    where: { id },
    include: {
      children: {
        orderBy: {
          fullName: "asc",
        },
      },
    },
  });
}

export async function createMass(values: CreateMassValues) {
  return prisma.communionMass.create({
    data: {
      name: values.name.trim(),
      benchesCount: values.benchesCount,
      seatsPerBench: values.seatsPerBench,
    },
  });
}

export async function updateMass(id: string, values: UpdateMassValues) {
  return prisma.communionMass.update({
    where: { id },
    data: {
      name: values.name.trim(),
      benchesCount: values.benchesCount,
      seatsPerBench: values.seatsPerBench,
      children: {
        updateMany: {
          where: {
            OR: [
              { benchNumber: { gt: values.benchesCount } },
              { seatNumber: { gt: values.seatsPerBench } },
            ],
          },
          data: {
            benchNumber: null,
            seatNumber: null,
          },
        },
      },
    },
  });
}

export async function createChild(massId: string, values: CreateChildValues) {
  return prisma.communionChild.create({
    data: {
      massId,
      fullName: values.fullName.trim(),
    },
  });
}

export async function updateChild(id: string, values: UpdateChildValues) {
  const hasBench = values.benchNumber !== null && Number.isFinite(values.benchNumber);
  const hasSeat = values.seatNumber !== null && Number.isFinite(values.seatNumber);

  return prisma.communionChild.update({
    where: { id },
    data: {
      fullName: values.fullName.trim(),
      benchNumber: hasBench ? values.benchNumber : null,
      seatNumber: hasSeat ? values.seatNumber : null,
    },
  });
}

export async function deleteChild(id: string) {
  return prisma.communionChild.delete({
    where: { id },
  });
}
