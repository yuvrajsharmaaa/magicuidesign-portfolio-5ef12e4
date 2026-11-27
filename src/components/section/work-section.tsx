"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full grid gap-3">
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0"
        >
          <AccordionTrigger className="hover:no-underline p-2.5 -mx-2.5 cursor-pointer rounded-xl hover:bg-muted/50 data-[state=open]:bg-muted/30 transition-colors group [&>svg]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <Avatar className="size-8 md:size-10 border shrink-0">
                  <AvatarImage
                    src={work.logoUrl}
                    alt={work.company}
                    className="object-cover"
                  />
                  <AvatarFallback>{work.company[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold leading-none flex flex-wrap items-center gap-2">
                    <span>{work.company}</span>
                    {work.badges &&
                      work.badges.map((badge) => (
                        <Badge
                          key={badge}
                          variant="secondary"
                          className="text-[10px] px-1.5 py-0 h-4 font-normal"
                        >
                          {badge}
                        </Badge>
                      ))}
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span className="hidden sm:inline">
                  {work.start} - {work.end ?? "Present"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground group-hover:text-foreground group-hover:border-foreground/20 transition-colors">
                  Details
                  <ChevronDown
                    className="size-3 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden
                  />
                </span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground space-y-2.5 pt-2.5 pb-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="sm:hidden tabular-nums">
                {work.start} - {work.end ?? "Present"}
              </span>
              {work.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3" aria-hidden />
                  {work.location}
                </span>
              )}
              {work.href && (
                <Link
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground underline-offset-4 hover:underline transition-colors"
                >
                  Company Website
                  <ArrowUpRight className="size-3" aria-hidden />
                </Link>
              )}
            </div>
            <div className="prose prose-sm max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert prose-ul:my-1 prose-li:my-0.5 prose-strong:text-foreground/90">
              <Markdown>{work.description}</Markdown>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
