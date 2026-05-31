import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import type { DetailBasePath, DetailCardItem } from "@/app/data/DetailCardItem";

export type DetailCardLabels = {
  stat1: string;
  stat2: string;
  stat3: string;
};

export type DetailCardIcons = {
  stat1: string;
  stat2: string;
  stat3: string;
};

export interface DetailCardProps {
  item: DetailCardItem;
  basePath: DetailBasePath;
  labels: DetailCardLabels;
  icons: DetailCardIcons;
  formatNumbers?: boolean;
}

const DetailCard: React.FC<DetailCardProps> = ({
  item,
  basePath,
  labels,
  icons,
  formatNumbers = true,
}) => {
  const { name, location, stat1, stat2, stat3, slug, images } = item;
  const mainImage = images?.[0]?.src || "/placeholder.jpg";
  const href = `/${basePath}/${slug}`;

  const format = (n?: number) =>
    n == null ? "" : formatNumbers ? n.toLocaleString() : n.toString();

  return (
    <div className="relative h-full flex flex-col rounded-2xl border border-dark/10 dark:border-white/10 group hover:shadow-2xl transition-all duration-300 bg-white dark:bg-dark">
      <div className="relative w-full h-60 overflow-hidden rounded-t-2xl">
        <Link href={href} className="block w-full h-full">
          <Image
            src={mainImage}
            alt={name}
            fill
            className="object-cover transition duration-500 group-hover:scale-110 group-hover:brightness-75"
            unoptimized
          />
        </Link>

        <div className="absolute top-5 right-5 p-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition duration-300">
          <Icon
            icon="solar:arrow-right-linear"
            width={20}
            height={20}
            className="text-black"
          />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-4 mb-6">
          <div className="min-w-0">
            <Link href={href}>
              <h3 className="text-xl font-medium text-black dark:text-white group-hover:text-primary transition line-clamp-2">
                {name}
              </h3>
            </Link>
            <p className="text-sm text-black/50 dark:text-white/50 line-clamp-1">
              {location}
            </p>
          </div>
        </div>

        <div className="mt-auto flex">
          <div className="flex flex-col gap-2 border-e border-black/10 dark:border-white/20 pr-4">
            <Icon icon={icons.stat1} width={18} height={18} />
            <p className="text-sm text-black dark:text-white">
              {format(stat1)} {labels.stat1}
            </p>
          </div>

          <div className="flex flex-col gap-2 border-e border-black/10 dark:border-white/20 px-4">
            <Icon icon={icons.stat2} width={18} height={18} />
            <p className="text-sm text-black dark:text-white">
              {format(stat2)} {labels.stat2}
            </p>
          </div>

          <div className="flex flex-col gap-2 pl-4">
            <Icon icon={icons.stat3} width={18} height={18} />
            <p className="text-sm text-black dark:text-white">
              {format(stat3)} {labels.stat3}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCard;