import React, { Suspense } from "react";
import CreatePageSkeleton from "./CreatePage/CreatedPageSkeleton";
import RenderPage from "./_component/RenderPage";
'react'

type Props = {}

const Page = (props:Props) => {
    return(
        <main className="w-full h-full pt-6">
            <Suspense fallback={<CreatePageSkeleton />}>
             <RenderPage/>
            </Suspense>
        </main>
    )
}

export default Page