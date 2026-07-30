import React from "react";
import Link from "next/link";
import Image from "next/image";

const Logo = ({ url = "/", type = "default" }) => {
    return (
        <Link href={url} className={`ps-logo${type === "white" ? " ps-logo--white" : ""}`}>
            <Image src="/static/img/brandLogo.svg" alt="logo" width={216} height={72} />
        </Link>
    );
};

export default Logo;