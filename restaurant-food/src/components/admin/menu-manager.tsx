"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { menuItems, type DietaryTag, type MenuCategory } from "@/lib/mock-data";

const categories: { value: "all" | MenuCategory; label: string }[] = [
  { value: "all", label: "All Categories" },
  { value: "starters", label: "Starters" },
  { value: "mains", label: "Mains" },
  { value: "desserts", label: "Desserts" },
  { value: "drinks", label: "Drinks" },
];

export function MenuManager() {
  const [filter, setFilter] = useState<"all" | MenuCategory>("all");
  const [message, setMessage] = useState<string | null>(null);

  const filteredItems =
    filter === "all" ? menuItems : menuItems.filter((item) => item.category === filter);

  const tags: DietaryTag[] = ["V", "GF", "VG", "DF"];

  return (
    <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
      <section className="paper-panel p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Menu Inventory
            </p>
            <h2 className="mt-2 text-3xl font-semibold">Menu Manager</h2>
          </div>
          <Select value={filter} onValueChange={(value) => setFilter(value as "all" | MenuCategory)}>
            <SelectTrigger className="h-11 w-full rounded-xl px-4 md:w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-border/70">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-strong text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Item</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Tags</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr key={item.id} className="border-t border-border/60 bg-card/70">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-14 overflow-hidden rounded-xl">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize">{item.category}</td>
                  <td className="px-4 py-3">{item.price}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-gold/50 bg-gold/10 text-wine">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="paper-panel p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
          Add / Edit Item
        </p>
        <h2 className="mt-2 text-3xl font-semibold">Item Form</h2>
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setMessage("Mock save complete. Menu item staged locally for preview.");
          }}
        >
          <Input className="h-11 rounded-xl px-4" placeholder="Name" required />
          <textarea
            className="min-h-28 w-full rounded-2xl border border-input bg-transparent px-4 py-3 text-sm outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/40"
            placeholder="Description"
            required
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Input className="h-11 rounded-xl px-4" placeholder="Price" required />
            <Select defaultValue="mains">
              <SelectTrigger className="h-11 w-full rounded-xl px-4">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.filter((category) => category.value !== "all").map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Input className="h-11 rounded-xl px-4" placeholder="Image URL" required />
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <label
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 px-3 py-2 text-sm"
              >
                <input type="checkbox" className="accent-[#3D0C11]" />
                {tag}
              </label>
            ))}
          </div>
          <Button size="lg" type="submit" className="h-11 rounded-full px-6 text-sm uppercase tracking-[0.2em]">
            Save Item
          </Button>
          {message ? (
            <p className="rounded-2xl border border-gold/50 bg-gold/10 px-4 py-3 text-sm">
              {message}
            </p>
          ) : null}
        </form>
      </section>
    </div>
  );
}

