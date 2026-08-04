import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import * as z from "zod"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from '../components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Eye, EyeClosed } from 'lucide-react'
import api from '../api/axios'
import {toast} from 'sonner'
import { useNavigate } from 'react-router-dom'

const formSchema = z.object({
    name: z.string().min(5, "Name should be at least 5 characters."),
    email: z.string().email("Invalid email address."),
    password: z.string().min(8, "Password should be at least 8 characters."),
    confirmPassword: z.string().min(8, "Password should be at least 8 characters.")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"]
})

const Register = () => {
  const navigate = useNavigate();
  const [show, setShow] = React.useState(false);
  const [showConfirm, setShowConfirm]= React.useState(false);

    const form = useForm({  // react hook form 
        resolver: zodResolver(formSchema), // that connects zod to react hook form 
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        },
    })
    
    const onSubmit = async (userData) =>{
        console.log(userData);

        try {
          const response =  await api.post ("/auth/register", userData);
          if (response.status === 201){
             toast.success("Account created Successfully ");
             navigate ("/login");
          }else {
            toast.error(response.data.message ||"Some error occured");
          }
        } catch (error) {
          toast.error(error.message ||"Some error occured");
          
        }
    }
    return (
       <form onSubmit={form.handleSubmit(onSubmit)}
       className ='px-4'>
            
       <Card className="w-full md:w-2/3 lg:w-1/3 mx-auto mt-32">
  <CardHeader>
    <CardTitle>Register to Wanderwise</CardTitle>
    <CardDescription>Fill your detail to create an account</CardDescription>
    
  </CardHeader>
  <CardContent >
    <Controller
  name="name"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
      <Input
        {...field}
        id={field.name}
        type="text"
        placeholder="Ram Bahadur"
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
   <Controller
  name="email"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
      <Input
        {...field}
        id={field.name}
        type="email"
        placeholder="abc@gmail.com"
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>

<div className='flex items-end gap-2'>
<Controller
  name="password"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
      <Input
        {...field}
        id={field.name}
        type={show ?"text" : "password"}
        placeholder="********"
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
 <Button onClick={()=>{setShow(!show)}} type="button" size="icon" variant='outline'>
  
  {
    show ? <EyeClosed /> : <Eye />
  }
 </Button>
</div>

<div className='flex items-end gap-2'>
  <Controller
  name="confirmPassword"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}> confirm Password</FieldLabel>
      <Input
        {...field}
        id={field.name}
        type={showConfirm ?"text" : "password"}
        placeholder="********"
        aria-invalid={fieldState.invalid}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
<Button onClick={()=>{setShowConfirm(!showConfirm)}} type="button" size="icon" variant='outline'>
  
  {
    showConfirm ? <EyeClosed /> : <Eye />
  }
 </Button>
</div>
  
  </CardContent>
  <CardFooter className="block">
    <Button type='submit' className="w-full">Register</Button>
    <div className="mt-2 text-center">Already have an account?
      <a  className="text-blue-500 underline"href="/login ">Login</a>
    </div>
    
  </CardFooter>
</Card>
</form>
    )
}

export default Register