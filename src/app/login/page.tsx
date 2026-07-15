'use client'
import { Card } from '@heroui/react';
import React from 'react';
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import Link from 'next/link';
import { IoLogoGoogle } from "react-icons/io";
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const Loginpage = () => {
    const router = useRouter();
    const OnSubmitt = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const user = Object.fromEntries(formData.entries()) as {

            email: string;
            password: string;

        };

        console.log(user);
        const { data, error } = await authClient.signIn.email({
            email: user.email, // user email address
            password: user.password, // user password -> min 8 characters by default

            callbackURL: "/" // A URL to redirect to after the user verifies their email (optional)
        }
        );
        if (data) {
            toast.success('Log in successfully')
            router.push("/");
        }
        if (error) {
            toast.error("somting went wrong")
            console.log(error.message)
        }
    };
    return (
        <div>
            <h1 className='text-2xl text-center mb-2'>Login Account</h1>
            <div className='min-h-screen flex  justify-center'>

                <Card className='border-1 border-gray-400'>
                    <Form onSubmit={OnSubmitt} className="flex w-96 flex-col gap-4" >

                        <TextField
                            isRequired
                            name="email"
                            type="email"
                            validate={(value) => {
                                if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                                    return "Please enter a valid email address";
                                }
                                return null;
                            }}
                        >
                            <Label>Email</Label>
                            <Input placeholder="john@example.com" />
                            <FieldError />
                        </TextField>
                        <TextField
                            isRequired
                            minLength={6}
                            name="password"
                            type="password"
                            validate={(value) => {
                                if (value.length < 6) {
                                    return "Password must be at least 6 characters";
                                }
                                if (!/[A-Z]/.test(value)) {
                                    return "Password must contain at least one uppercase letter";
                                }
                                if (!/[a-z]/.test(value)) {
                                    return "Password must contain at least one lowercase letter";
                                }
                                if (!/[0-9]/.test(value)) {
                                    return "Password must contain at least one number";
                                }
                                return null;
                            }}
                        >
                            <Label>Password</Label>
                            <Input placeholder="Enter your password" />
                            <Description>Must be at least 6 characters with 1 uppercase, 1 lowercase and 1 number</Description>
                            <FieldError />
                        </TextField>
                        <div className="flex justify-center gap-2">
                            <Button className={'bg-[#2d8a6b] text-white w-full rounded-none'} type="submit">

                                login
                            </Button>

                        </div>
                        <Link href={'/sing-up'} className='text-center'>Don’t have an account? <span className='text-blue-700'>Register</span></Link>
                    </Form>
                    <Button variant='outline' className={'  w-full rounded-none'}>

                        <IoLogoGoogle /> log in with google
                    </Button>
                </Card>
            </div>
        </div>
    );
};

export default Loginpage;