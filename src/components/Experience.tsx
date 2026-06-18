import Image from "next/image";
import Link from "next/link";

import { CalendarDays, ExternalLink } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import {CONFIG} from "@/global-config";

export const Experience = () => {
    return (
        <>
           <h2 className="text-xl font-bold mb-4 text-black dark:text-white">Work Experience</h2>
            <Card>
                <CardContent className="pt-6">
                    <ul className="space-y-8">
                        {CONFIG.experience.map((exp, i) => (
                            <li key={i} className="border-b last:border-b-0 pb-8 last:pb-0">
                                {/* Job Details */}
                                <div className="flex items-center space-x-4">
                                    <Image
                                        src={exp.logo}
                                        alt={exp.company}
                                        width={40}
                                        height={40}
                                        className="rounded-md border shadow-md object-cover"
                                    />
                                    <div>
                                        <h3 className="font-semibold">
                                            {exp.role}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            {exp.company}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground mt-2 flex items-center">
                                    <CalendarDays className="size-3 mr-2"/>
                                    {exp.duration}
                                </p>
                                <ul className="text-sm mt-2 list-disc pl-5 space-y-1">
                                    {exp.description.map((point, j) => (
                                        <li key={j}>{point}</li>
                                    ))}
                                </ul>
                                {exp.links && exp.links.length > 0 && (
                                    <div className="flex flex-row flex-wrap gap-3 mt-3">
                                        {exp.links.map((l, k) => (
                                            <Link
                                                key={k}
                                                href={l.url}
                                                target="_blank"
                                                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                                            >
                                                {l.label}
                                                <ExternalLink className="size-3" />
                                            </Link>
                                        ))}
                                    </div>
                                )}
                                {/* { exp.images && (
                                <ExpImages
                                    role={exp.role}
                                    link={exp.link}
                                    images={exp.images}
                                    duration={exp.duration}
                                /> )} */}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </>
    )
}
