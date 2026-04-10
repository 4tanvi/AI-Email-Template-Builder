import React, { useState } from "react";
import { Button } from "../ui/button";
import { Link } from "lucide-react";

function EmailTemplateList() {
    const [emailList,setEmailList]=useState([]);
    return(
        <div>
            <h2 className="font-bold text-xl text-primary mt-7">Workspace</h2>
            {emailList?.length==0&&
                <div className="flex justify-center mt-7 flex-col items-center">
                    <Image src={'/email.png'}
                    alt='email' height={250} width={250}
                    />
                    <Link href={'/dashboard/create'}>
                    <Button className='mt-7'>+ Create New</Button>
                    </Link>
                </div>
            }
        </div>
    )
}

export default EmailTemplateList