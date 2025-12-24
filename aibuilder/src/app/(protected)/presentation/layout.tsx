import React from "react";

type Props = {
    childern:React.ReactNode
}

const Layout = (props: Props) =>{
    return<div className="h-full w-full overflow-x-hidden">{props.childern}</div>
}

export default Layout