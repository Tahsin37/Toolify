"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
    HTMLInputElement,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> & {
        value?: number[]
        defaultValue?: number[]
        min?: number
        max?: number
        step?: number
        onValueChange?: (value: number[]) => void
    }
>(({ className, value, defaultValue, min = 0, max = 100, step = 1, onValueChange, ...props }, ref) => {
    // Determine if controlled or uncontrolled
    const [internalValue, setInternalValue] = React.useState(defaultValue || [min])
    const currentValue = value || internalValue

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = [parseFloat(e.target.value)]
        if (!value) {
            setInternalValue(newValue)
        }
        onValueChange?.(newValue)
    }

    return (
        <input
            type="range"
            ref={ref}
            className={cn(
                "w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                className
            )}
            min={min}
            max={max}
            step={step}
            value={currentValue[0]}
            onChange={handleInputChange}
            {...props}
        />
    )
})
Slider.displayName = "Slider"

export { Slider }
