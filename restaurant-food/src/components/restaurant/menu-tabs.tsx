"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dietaryLabels, getMenuByCategory, type MenuCategory } from "@/lib/mock-data";

const categories: { value: MenuCategory; label: string }[] = [
  { value: "starters", label: "Starters" },
  { value: "mains", label: "Mains" },
  { value: "desserts", label: "Desserts" },
  { value: "drinks", label: "Drinks" },
];

export function MenuTabs() {
  return (
    <Tabs defaultValue="starters" className="gap-8">
      <TabsList
        variant="line"
        className="flex w-full flex-wrap gap-3 border-b border-border/70 pb-3"
      >
        {categories.map((category) => (
          <TabsTrigger
            key={category.value}
            value={category.value}
            className="rounded-full px-4 py-2 text-sm uppercase tracking-[0.18em] data-active:bg-[color:rgb(232_168_56_/_0.16)]"
          >
            {category.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {categories.map((category) => (
        <TabsContent key={category.value} value={category.value}>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {getMenuByCategory(category.value).map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden rounded-[1.75rem] border-border/70 bg-card/85"
              >
                <div className="relative h-56">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgb(61_12_17_/_0.72)] via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 rounded-full bg-ivory/92 px-3 py-1 text-sm font-semibold text-wine">
                    {item.price}
                  </div>
                </div>
                <CardContent className="space-y-4 px-5 py-5">
                  <h3 className="text-2xl font-semibold">{item.name}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        title={dietaryLabels[tag]}
                        className="border-gold/50 bg-gold/10 px-2.5 text-wine"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

