"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { OctagonAlertIcon } from "lucide-react";
import { register } from "@/services/auth";
import { useRouter } from "next/navigation";




const formSchema = z.object({
    email: z.email({ message: "Please enter a valid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
    cnfPassword: z.string().min(6, { message: "Confirm Password must be at least 6 characters long" }),
}).refine(
    (data) => data.password === data.cnfPassword, {
    message: "Passwords don't match. Please try again!",
    path: ["cnfPassword"],
});

export const SignUpView = () => {

    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
            cnfPassword: "",
        },
    });




    const onSubmit = async (data: z.infer<typeof formSchema>) => {

        setError(null);
        setLoading(true);

        try {
            await register(data.email, data.password);

            router.replace("/dashboard");
        } catch (err) {
            console.log(err);
            setError((err as Error).message || "An error occurred during registration. Please try again.");
        } finally {
            setLoading(false);
        }

    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Spinner />
            </div>
        );
    }

    return (
        <div className="flex flex-col p-6">
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 md:p-8">
                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col items-center text-center">
                                    <h1 className="text-2xl font-semibold">Let&apos;s get started</h1>
                                    <p className="text-muted-foreground text-balance">Create a new account</p>
                                </div>

                                <div className="grid gap-3">
                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => {
                                            return <FormItem>
                                                <FormLabel htmlFor="email">Email</FormLabel>
                                                <Input
                                                    id="email" type="email" placeholder="iam@example.com" {...field} />
                                                <FormMessage />
                                            </FormItem>;
                                        }}
                                    />
                                </div>



                                <div className="grid gap-3">
                                    <FormField
                                        control={form.control}
                                        name="password"
                                        render={({ field }) => {
                                            return <FormItem>
                                                <FormLabel htmlFor="password">Password</FormLabel>
                                                <Input
                                                    id="password" type="password" placeholder="********" {...field} />
                                                <FormMessage />
                                            </FormItem>;
                                        }}
                                    />
                                </div>

                                <div className="grid gap-3">
                                    <FormField
                                        control={form.control}
                                        name="cnfPassword"
                                        render={({ field }) => {
                                            return <FormItem>
                                                <FormLabel htmlFor="cnfPassword">Confirm Password</FormLabel>
                                                <Input
                                                    id="cnfPassword" type="password" placeholder="********" {...field} />
                                                <FormMessage />
                                            </FormItem>;
                                        }}
                                    />
                                </div>

                                {!!error &&
                                    <Alert className="bg-destructive/30 ">
                                        <OctagonAlertIcon className="w-4 h-4 text-destructive" />
                                        <AlertTitle >
                                            {error}
                                        </AlertTitle>
                                    </Alert>
                                }

                                {loading && <Button disabled size="sm">
                                    <Spinner />
                                    Signing up...
                                </Button>
                                }

                                {!loading && <Button type="submit"  >
                                    Sign up
                                </Button>}

                                <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                    <span className="bg-card text-muted-foreground relative z-10 px-2">Or continue with</span>
                                </div>


                                <div className="text-center text-sm">
                                    Already have an account? <Link href="/sign-in" className="font-bold" >Log in</Link>
                                </div>
                            </div>
                        </form>
                    </Form>

                    <div className="bg-radial from-pink-200 to-pink-400 relative hidden md:flex flex-col gap-y-4 items-center justify-center">

                        <p className="text-2xl font-semibold text-purple-800 pb-4">
                            MyNotes
                        </p>
                    </div>
                </CardContent>
            </Card>

            <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4 mt-6">
                By clicking continue, you agree our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            </div>
        </div>
    );
};