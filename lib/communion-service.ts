import { prisma } from "@/lib/prisma";
import {
  emptyCommunionDetail,
  type CommunionChild,
  type CommunionDetail,
  type ParticipationItem,
} from "@/lib/communion-detail";
import type { Communion } from "@/lib/communions";
import {
  getBenchIdForSeatId,
  getDefaultBenchSeatAssignments,
  normalizeBenchSeatAssignments,
} from "@/components/communions/overview-helpers";

function mapCommunionSummary(record: {
  slug: string;
  date: string;
  hour: string;
}): Communion {
  return {
    slug: record.slug,
    date: record.date,
    hour: record.hour,
  };
}

function mapCommunionDetail(record: {
  extraSeatSide: string;
  children: Array<{ id: string; name: string; seatId: string | null }>;
  participationItems: Array<{
    id: string;
    group: string;
    title: string;
    assignedPerson: string;
    relatedChildId: string | null;
    content: string;
  }>;
  benchSeatAssignments: Array<{ benchId: string; seatId: string | null }>;
}): CommunionDetail {
  const benchSeatAssignments = normalizeBenchSeatAssignments(
    emptyCommunionDetail.benches,
    emptyCommunionDetail.seats,
    record.benchSeatAssignments,
  );

  const children: CommunionChild[] = record.children.map((child) => ({
    id: child.id,
    name: child.name,
    seatId: child.seatId,
    benchId: getBenchIdForSeatId(child.seatId, benchSeatAssignments),
  }));

  const participationItems: ParticipationItem[] = record.participationItems.map(
    (item) => ({
      id: item.id,
      group: item.group,
      title: item.title,
      assignedPerson: item.assignedPerson,
      relatedChildId: item.relatedChildId,
      content: item.content,
    }),
  );

  return {
    seats: emptyCommunionDetail.seats,
    benches: emptyCommunionDetail.benches,
    children,
    participationItems,
    benchSeatAssignments,
    extraSeatSide: record.extraSeatSide === "right" ? "right" : "left",
  };
}

export async function getCommunions() {
  const communions = await prisma.communion.findMany({
    orderBy: [{ date: "asc" }, { hour: "asc" }],
  });

  return communions.map(mapCommunionSummary);
}

export async function getCommunionSummariesExceptSlug(currentSlug: string) {
  const communions = await prisma.communion.findMany({
    where: {
      slug: {
        not: currentSlug,
      },
    },
    orderBy: [{ date: "asc" }, { hour: "asc" }],
  });

  return communions.map(mapCommunionSummary);
}

export async function getCommunionBySlug(slug: string) {
  const communion = await prisma.communion.findUnique({
    where: { slug },
    include: {
      children: {
        orderBy: { createdAt: "asc" },
      },
      participationItems: {
        orderBy: [{ group: "asc" }, { title: "asc" }, { createdAt: "asc" }],
      },
      benchSeatAssignments: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!communion) {
    return null;
  }

  return {
    communion: mapCommunionSummary(communion),
    detail: mapCommunionDetail(communion),
  };
}

export async function getCommunionParticipationTemplates(sourceSlug: string) {
  const communion = await prisma.communion.findUnique({
    where: { slug: sourceSlug },
    select: {
      participationItems: {
        orderBy: [{ group: "asc" }, { title: "asc" }, { createdAt: "asc" }],
        select: {
          group: true,
          title: true,
          content: true,
        },
      },
    },
  });

  if (!communion) {
    throw new Error("Comunion no encontrada.");
  }

  return communion.participationItems.map((item) => ({
    group: item.group,
    title: item.title,
    assignedPerson: "",
    relatedChildId: null,
    content: item.content,
  }));
}

export async function createCommunion(values: Communion) {
  const created = await prisma.communion.create({
    data: {
      slug: values.slug.trim(),
      date: values.date.trim(),
      hour: values.hour.trim(),
      extraSeatSide: emptyCommunionDetail.extraSeatSide,
      benchSeatAssignments: {
        create: getDefaultBenchSeatAssignments(
          emptyCommunionDetail.benches,
          emptyCommunionDetail.seats,
        ).map((assignment) => ({
          benchId: assignment.benchId,
          seatId: assignment.seatId,
        })),
      },
    },
  });

  return mapCommunionSummary(created);
}

export async function updateCommunion(originalSlug: string, values: Communion) {
  const updated = await prisma.communion.update({
    where: { slug: originalSlug },
    data: {
      slug: values.slug.trim(),
      date: values.date.trim(),
      hour: values.hour.trim(),
    },
  });

  return mapCommunionSummary(updated);
}

export async function deleteCommunion(slug: string) {
  await prisma.communion.delete({
    where: { slug },
  });
}

export async function saveCommunionDetail(
  slug: string,
  detail: CommunionDetail,
) {
  const communion = await prisma.communion.findUnique({
    where: { slug },
    select: { id: true },
  });

  if (!communion) {
    throw new Error("Comunion no encontrada.");
  }

  const normalizedAssignments = normalizeBenchSeatAssignments(
    emptyCommunionDetail.benches,
    emptyCommunionDetail.seats,
    detail.benchSeatAssignments,
  );

  await prisma.$transaction(async (tx) => {
    await tx.communion.update({
      where: { id: communion.id },
      data: {
        extraSeatSide: detail.extraSeatSide,
      },
    });

    const childIds = detail.children.map((child) => child.id);
    await tx.communionDetailChild.deleteMany({
      where: {
        communionId: communion.id,
        ...(childIds.length > 0 ? { id: { notIn: childIds } } : {}),
      },
    });

    for (const child of detail.children) {
      await tx.communionDetailChild.upsert({
        where: { id: child.id },
        create: {
          id: child.id,
          communionId: communion.id,
          name: child.name.trim(),
          seatId: child.seatId,
        },
        update: {
          name: child.name.trim(),
          seatId: child.seatId,
        },
      });
    }

    const participationIds = detail.participationItems.map((item) => item.id);
    await tx.communionParticipationItem.deleteMany({
      where: {
        communionId: communion.id,
        ...(participationIds.length > 0
          ? { id: { notIn: participationIds } }
          : {}),
      },
    });

    for (const item of detail.participationItems) {
      await tx.communionParticipationItem.upsert({
        where: { id: item.id },
        create: {
          id: item.id,
          communionId: communion.id,
          group: item.group.trim(),
          title: item.title.trim(),
          assignedPerson: item.assignedPerson.trim(),
          relatedChildId: item.relatedChildId,
          content: item.content,
        },
        update: {
          group: item.group.trim(),
          title: item.title.trim(),
          assignedPerson: item.assignedPerson.trim(),
          relatedChildId: item.relatedChildId,
          content: item.content,
        },
      });
    }

    await tx.communionBenchSeatMap.deleteMany({
      where: {
        communionId: communion.id,
      },
    });

    await tx.communionBenchSeatMap.createMany({
      data: normalizedAssignments.map((assignment) => ({
        communionId: communion.id,
        benchId: assignment.benchId,
        seatId: assignment.seatId,
      })),
    });
  });

  return getCommunionBySlug(slug);
}
