import { cva, type VariantProps } from "class-variance-authority";
import {  type ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const buttonStyles =cva("p-2", {
    variants:{
        variant:{
            rectangle:"rounded-md p-1",
            circle:"rounded-full p-2"
        }
    },
    defaultVariants:{
        variant:"rectangle",

    }
})

type ButtonProps=VariantProps<typeof buttonStyles>& ComponentProps<"button"> & React.ButtonHTMLAttributes<HTMLButtonElement>


export function Button({variant,className,children}:ButtonProps){
    return(
        <button className={twMerge(buttonStyles({ variant}),className) }>{children}</button>
    )
}