"use client"

import { motion } from "framer-motion"
import { useLinktreeList } from "@/app/[lang]/links/_lib/useLinktreeList"
import Header from "@/components/layout/Header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import LinkItem from "./LinkItem"
import Footer from "@/components/layout/Footer"

function Links() {
    const [linkList] = useLinktreeList()

    const sortedLinks = linkList.data?.links
        .filter((l) => l.isActive)
        .sort((a, b) => {
            if (a.displayOrder === b.displayOrder) {
                if (a.displayOrder === 0) {
                    return new Date(a.createdOn).getTime() - new Date(b.createdOn).getTime()
                }
                return 0
            }
            return a.displayOrder - b.displayOrder
        }) ?? []

    return (
        <>
            <Header />
            <main className="relative min-h-screen">

                <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col items-center px-6 py-16">
                    {/* Profile */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-10 text-center"
                    >
                        <div className="vitrine mb-6 inline-flex items-center justify-center rounded-full p-1.5">
                            <Avatar className="h-20 w-20">
                                <AvatarImage
                                    src="https://avatars.githubusercontent.com/u/67432564?s=400&u=725e1ed64ea2108364b514fa74405600f168242b&v=4"
                                    alt="Luka Dev Studio"
                                />
                                <AvatarFallback className="text-xl font-semibold">LL</AvatarFallback>
                            </Avatar>
                        </div>
                        <h1 className="mb-1 text-2xl font-semibold tracking-tight text-foreground">Luka Dev Studio</h1>
                        <p className="text-sm text-muted-foreground">Code that ships</p>
                    </motion.div>

                    {/* Links */}
                    <div className="w-full space-y-3">
                        {linkList.isPending ? (
                            Array(4).fill(null).map((_, i) => (
                                <Skeleton key={i} className="vitrine-plate h-[72px] w-full rounded-[1.25rem] bg-transparent" />
                            ))
                        ) : linkList.isError ? (
                            <p className="text-center text-sm text-destructive">{linkList.error.message}</p>
                        ) : sortedLinks.length > 0 ? (
                            sortedLinks.map((link, i) => (
                                <LinkItem key={link.id} link={link} index={i} />
                            ))
                        ) : (
                            <p className="text-center text-sm text-muted-foreground">No links found.</p>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Links
