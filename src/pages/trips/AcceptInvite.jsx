import api from '@/api/axios';
import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

const AcceptInvite = () => {

    const {tripId } = useParams();

    const [searchParams] = useSearchParams("token");

    const  accept = async ()=>{
        try{
            const  response = await api.post(`/trips/${tripId}/accept-invite? token =${token}`);

            if(response.status == 200){
                toast.success("Invitaion accepted successfully");
                navigate(`/trips/${tripId}`);
            }else{
               toast.error(response.data.message || "Failed to accept invite"); 
            }


        }catch(error){
             toast.error(response.data.message || "Failed to accept invite");
        }
    }

  return (
    <div className ='w-full  h-60vh flex items-center justify-center'>
        <Button onClick={accept} variant='default'>Accept Invite</Button>

    </div>
  )
}

export default AcceptInvite